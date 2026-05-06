import dotenv from 'dotenv'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

dotenv.config({ path: path.join(rootDir, '.env') })

const app = express()
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/config', (_req, res) => {
  const v = process.env.DEEPSEEK_API_KEY
  res.json({ hasApiKey: Boolean(v && String(v).trim().length > 0) })
})

function mustGetEnv(name) {
  const v = process.env[name]
  if (!v) throw new Error(`Missing required env var: ${name}`)
  return v
}

app.post('/api/chat', async (req, res) => {
  try {
    const apiKey = mustGetEnv('DEEPSEEK_API_KEY')

    const { messages, locale, context } = req.body ?? {}
    if (!Array.isArray(messages)) {
      res.status(400).json({ error: '`messages` must be an array' })
      return
    }

    const lang = locale === 'cn' ? 'Chinese' : 'English'
    const system = [
      `You are the on-site guide for Dujiangyan, Anlan Bridge, Min River irrigation, and related heritage, history, hydraulics, and travel. Reply in ${lang}.`,
      `Answer clearly in one reply (about 2–5 short sentences). No lists unless asked. No meta filler.`,
      `Use the site context when it helps; use accurate general knowledge on the same topics. If the question is clearly off-topic, one short polite line and stop.`,
      context ? `Site context:\n${String(context).slice(0, 14000)}` : '',
    ]
      .filter(Boolean)
      .join('\n\n')

    const payload = {
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: system }, ...messages],
      stream: false,
      temperature: 0.45,
      max_tokens: 320,
    }

    const r = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    })

    if (!r.ok) {
      const txt = await r.text().catch(() => '')
      res.status(502).json({ error: 'Chat API request failed', status: r.status, detail: txt.slice(0, 2000) })
      return
    }

    const data = await r.json()
    const content = data?.choices?.[0]?.message?.content ?? ''
    res.json({ content })
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : 'Server error' })
  }
})

const port = Number(process.env.PORT || 5173)
const isProd = process.env.NODE_ENV === 'production'

if (isProd) {
  const distDir = path.resolve(rootDir, 'dist')
  app.use(express.static(distDir))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })
} else {
  const { createServer } = await import('vite')
  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'spa',
  })
  app.use(vite.middlewares)
}

app.listen(port, () => {
  console.log(`[site] listening on http://localhost:${port}`)
})

