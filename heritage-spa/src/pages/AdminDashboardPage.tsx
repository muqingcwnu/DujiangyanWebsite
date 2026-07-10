import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AdminButton,
  AdminLinkButton,
  AdminShell,
} from '../components/admin/AdminShell'
import {
  api,
  clearToken,
  type GalleryItem,
  type HeritageSection,
  type TimelineEvent,
} from '../api/client'

type Tab = 'heritage' | 'gallery' | 'timeline'

const TAB_LABELS: Record<Tab, string> = {
  heritage: 'Heritage',
  gallery: 'Gallery',
  timeline: 'Timeline',
}

const emptyHeritage = (): Omit<HeritageSection, 'id'> => ({
  sectionKey: '',
  titleEn: '',
  titleCn: '',
  bodyEn: '',
  bodyCn: '',
  imageUrl: '',
  sortOrder: 0,
  published: true,
})

const emptyGallery = (): Omit<GalleryItem, 'id'> => ({
  category: 'bridge',
  src: '',
  altEn: '',
  altCn: '',
  captionEn: '',
  captionCn: '',
  sortOrder: 0,
})

const emptyTimeline = (): Omit<TimelineEvent, 'id'> => ({
  eventYear: '',
  titleEn: '',
  titleCn: '',
  bodyEn: '',
  bodyCn: '',
  sortOrder: 0,
})

export function AdminDashboardPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('heritage')
  const [user, setUser] = useState('')
  const [error, setError] = useState('')
  const [heritage, setHeritage] = useState<HeritageSection[]>([])
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [timeline, setTimeline] = useState<TimelineEvent[]>([])
  const [editingHeritage, setEditingHeritage] = useState<Omit<HeritageSection, 'id'>>(emptyHeritage())
  const [editingGallery, setEditingGallery] = useState<Omit<GalleryItem, 'id'>>(emptyGallery())
  const [editingTimeline, setEditingTimeline] = useState<Omit<TimelineEvent, 'id'>>(emptyTimeline())
  const [editId, setEditId] = useState<number | null>(null)

  async function loadAll() {
    const [h, g, t] = await Promise.all([
      api.listHeritage(true),
      api.listGallery(),
      api.listTimeline(),
    ])
    setHeritage(h)
    setGallery(g)
    setTimeline(t)
  }

  useEffect(() => {
    document.title = 'Admin Dashboard · Dujiangyan Heritage'
    ;(async () => {
      try {
        const me = await api.me()
        if (me.role !== 'ADMIN') {
          clearToken()
          navigate('/admin/login')
          return
        }
        setUser(me.username)
        await loadAll()
      } catch {
        navigate('/admin/login')
      }
    })()
  }, [navigate])

  async function run(action: () => Promise<void>) {
    setError('')
    try {
      await action()
      await loadAll()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Operation failed')
    }
  }

  function resetEdit() {
    setEditId(null)
    setEditingHeritage(emptyHeritage())
    setEditingGallery(emptyGallery())
    setEditingTimeline(emptyTimeline())
  }

  return (
    <AdminShell
      title="Admin Dashboard"
      kicker="Heritage CMS"
      subtitle="Content management for the public portal"
      user={user}
      actions={
        <>
          <AdminLinkButton to="/en">View site</AdminLinkButton>
          <AdminButton
            variant="ghost"
            onClick={() => {
              clearToken()
              navigate('/admin/login')
            }}
          >
            Log out
          </AdminButton>
        </>
      }
    >
      <div className="wp">
        <div className="admin-stats-row">
          <StatCard label="Heritage sections" value={heritage.length} accent="burgundy" />
          <StatCard label="Gallery items" value={gallery.length} accent="gold" />
          <StatCard label="Timeline events" value={timeline.length} accent="teal" />
        </div>

        <div className="admin-tabs portal-tabs" role="tablist">
          {(['heritage', 'gallery', 'timeline'] as Tab[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              className={`portal-tab ${tab === key ? 'is-active' : ''}`}
              onClick={() => {
                setTab(key)
                resetEdit()
              }}
            >
              {TAB_LABELS[key]}
              {tab === key ? (
                <motion.span layoutId="admin-tab-underline" className="portal-tab-underline" aria-hidden />
              ) : null}
            </button>
          ))}
        </div>

        {error ? (
          <p className="admin-error admin-error-banner" role="alert">
            {error}
          </p>
        ) : null}

        {tab === 'heritage' ? (
          <CrudPanel
            title="Heritage Sections"
            hint="Published sections appear in the Live Updates tab on the public site."
            rows={heritage.map((r) => ({
              id: r.id,
              primary: r.titleEn,
              secondary: r.sectionKey,
              meta: r.published ? 'Published' : 'Draft',
            }))}
            form={
              <HeritageForm
                value={editingHeritage}
                onChange={setEditingHeritage}
                onSubmit={() =>
                  run(async () => {
                    if (editId) await api.updateHeritage(editId, editingHeritage)
                    else await api.createHeritage(editingHeritage)
                    resetEdit()
                  })
                }
                onCancel={editId ? resetEdit : undefined}
                submitLabel={editId ? 'Update section' : 'Create section'}
              />
            }
            onEdit={(index) => {
              const item = heritage[index]
              setEditId(item.id)
              setEditingHeritage({
                sectionKey: item.sectionKey,
                titleEn: item.titleEn,
                titleCn: item.titleCn,
                bodyEn: item.bodyEn,
                bodyCn: item.bodyCn,
                imageUrl: item.imageUrl ?? '',
                sortOrder: item.sortOrder,
                published: item.published,
              })
            }}
            onDelete={(index) =>
              run(async () => {
                await api.deleteHeritage(heritage[index].id)
                if (editId === heritage[index].id) resetEdit()
              })
            }
          />
        ) : null}

        {tab === 'gallery' ? (
          <CrudPanel
            title="Gallery Items"
            hint="Images shown in the Spotlight tab and gallery sections."
            rows={gallery.map((r) => ({
              id: r.id,
              primary: r.captionEn,
              secondary: r.category,
              meta: r.src,
            }))}
            form={
              <GalleryForm
                value={editingGallery}
                onChange={setEditingGallery}
                onSubmit={() =>
                  run(async () => {
                    if (editId) await api.updateGallery(editId, editingGallery)
                    else await api.createGallery(editingGallery)
                    resetEdit()
                  })
                }
                onCancel={editId ? resetEdit : undefined}
                submitLabel={editId ? 'Update item' : 'Create item'}
              />
            }
            onEdit={(index) => {
              const item = gallery[index]
              setEditId(item.id)
              setEditingGallery({
                category: item.category,
                src: item.src,
                altEn: item.altEn,
                altCn: item.altCn,
                captionEn: item.captionEn,
                captionCn: item.captionCn,
                sortOrder: item.sortOrder,
              })
            }}
            onDelete={(index) =>
              run(async () => {
                await api.deleteGallery(gallery[index].id)
              })
            }
          />
        ) : null}

        {tab === 'timeline' ? (
          <CrudPanel
            title="Timeline Events"
            hint="Milestones shown in the Milestones tab and timeline section."
            rows={timeline.map((r) => ({
              id: r.id,
              primary: r.titleEn,
              secondary: r.eventYear,
              meta: undefined,
            }))}
            form={
              <TimelineForm
                value={editingTimeline}
                onChange={setEditingTimeline}
                onSubmit={() =>
                  run(async () => {
                    if (editId) await api.updateTimeline(editId, editingTimeline)
                    else await api.createTimeline(editingTimeline)
                    resetEdit()
                  })
                }
                onCancel={editId ? resetEdit : undefined}
                submitLabel={editId ? 'Update event' : 'Create event'}
              />
            }
            onEdit={(index) => {
              const item = timeline[index]
              setEditId(item.id)
              setEditingTimeline({
                eventYear: item.eventYear,
                titleEn: item.titleEn,
                titleCn: item.titleCn,
                bodyEn: item.bodyEn,
                bodyCn: item.bodyCn,
                sortOrder: item.sortOrder,
              })
            }}
            onDelete={(index) =>
              run(async () => {
                await api.deleteTimeline(timeline[index].id)
              })
            }
          />
        ) : null}
      </div>
    </AdminShell>
  )
}

function StatCard({ label, value, accent }: { label: string; value: number; accent: 'burgundy' | 'gold' | 'teal' }) {
  return (
    <motion.div
      className={`portal-card admin-stat-card admin-stat-${accent}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <span className="admin-stat-value">{value}</span>
      <span className="admin-stat-label">{label}</span>
    </motion.div>
  )
}

type Row = { id: number; primary: string; secondary: string; meta?: string }

function CrudPanel({
  title,
  hint,
  rows,
  form,
  onEdit,
  onDelete,
}: {
  title: string
  hint?: string
  rows: Row[]
  form: React.ReactNode
  onEdit: (index: number) => void
  onDelete: (index: number) => void
}) {
  return (
    <div className="admin-crud-grid">
      <section className="portal-card admin-crud-list">
        <div className="admin-crud-list-head">
          <h2 className="admin-crud-title">{title}</h2>
          {hint ? <p className="admin-crud-hint">{hint}</p> : null}
        </div>
        {rows.length === 0 ? (
          <p className="admin-empty">No items yet — create one using the form.</p>
        ) : (
          <ul className="admin-row-list">
            {rows.map((row, i) => (
              <li key={row.id} className="admin-row-item">
                <div className="admin-row-text">
                  <span className="admin-row-primary">{row.primary}</span>
                  <span className="admin-row-secondary">{row.secondary}</span>
                  {row.meta ? <span className="admin-row-meta">{row.meta}</span> : null}
                </div>
                <span className="admin-row-actions">
                  <button type="button" className="admin-text-link" onClick={() => onEdit(i)}>
                    Edit
                  </button>
                  <button type="button" className="admin-text-link admin-text-danger" onClick={() => onDelete(i)}>
                    Delete
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="portal-card admin-crud-form">{form}</section>
    </div>
  )
}

function HeritageForm({
  value,
  onChange,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  value: Omit<HeritageSection, 'id'>
  onChange: (v: Omit<HeritageSection, 'id'>) => void
  onSubmit: () => void
  onCancel?: () => void
  submitLabel: string
}) {
  return (
    <form
      className="admin-form"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <h3 className="admin-form-title">{submitLabel.includes('Update') ? 'Edit section' : 'New section'}</h3>
      <Field label="Section key" value={value.sectionKey} onChange={(v) => onChange({ ...value, sectionKey: v })} />
      <Field label="Title (EN)" value={value.titleEn} onChange={(v) => onChange({ ...value, titleEn: v })} />
      <Field label="Title (CN)" value={value.titleCn} onChange={(v) => onChange({ ...value, titleCn: v })} />
      <TextArea label="Body (EN)" value={value.bodyEn} onChange={(v) => onChange({ ...value, bodyEn: v })} />
      <TextArea label="Body (CN)" value={value.bodyCn} onChange={(v) => onChange({ ...value, bodyCn: v })} />
      <Field label="Image URL" value={value.imageUrl ?? ''} onChange={(v) => onChange({ ...value, imageUrl: v })} />
      <Field
        label="Sort order"
        value={String(value.sortOrder)}
        onChange={(v) => onChange({ ...value, sortOrder: Number(v) || 0 })}
      />
      <label className="admin-checkbox">
        <input
          type="checkbox"
          checked={value.published}
          onChange={(e) => onChange({ ...value, published: e.target.checked })}
        />
        Published on public site
      </label>
      <div className="admin-form-actions">
        {onCancel ? (
          <button type="button" className="admin-btn admin-btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
        <button type="submit" className="admin-btn admin-btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

function GalleryForm({
  value,
  onChange,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  value: Omit<GalleryItem, 'id'>
  onChange: (v: Omit<GalleryItem, 'id'>) => void
  onSubmit: () => void
  onCancel?: () => void
  submitLabel: string
}) {
  return (
    <form
      className="admin-form"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <h3 className="admin-form-title">{submitLabel.includes('Update') ? 'Edit item' : 'New item'}</h3>
      <Field label="Category" value={value.category} onChange={(v) => onChange({ ...value, category: v })} />
      <Field label="Image src" value={value.src} onChange={(v) => onChange({ ...value, src: v })} />
      <Field label="Alt (EN)" value={value.altEn} onChange={(v) => onChange({ ...value, altEn: v })} />
      <Field label="Alt (CN)" value={value.altCn} onChange={(v) => onChange({ ...value, altCn: v })} />
      <Field label="Caption (EN)" value={value.captionEn} onChange={(v) => onChange({ ...value, captionEn: v })} />
      <Field label="Caption (CN)" value={value.captionCn} onChange={(v) => onChange({ ...value, captionCn: v })} />
      <Field
        label="Sort order"
        value={String(value.sortOrder)}
        onChange={(v) => onChange({ ...value, sortOrder: Number(v) || 0 })}
      />
      <div className="admin-form-actions">
        {onCancel ? (
          <button type="button" className="admin-btn admin-btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
        <button type="submit" className="admin-btn admin-btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

function TimelineForm({
  value,
  onChange,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  value: Omit<TimelineEvent, 'id'>
  onChange: (v: Omit<TimelineEvent, 'id'>) => void
  onSubmit: () => void
  onCancel?: () => void
  submitLabel: string
}) {
  return (
    <form
      className="admin-form"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <h3 className="admin-form-title">{submitLabel.includes('Update') ? 'Edit event' : 'New event'}</h3>
      <Field label="Year" value={value.eventYear} onChange={(v) => onChange({ ...value, eventYear: v })} />
      <Field label="Title (EN)" value={value.titleEn} onChange={(v) => onChange({ ...value, titleEn: v })} />
      <Field label="Title (CN)" value={value.titleCn} onChange={(v) => onChange({ ...value, titleCn: v })} />
      <TextArea label="Body (EN)" value={value.bodyEn} onChange={(v) => onChange({ ...value, bodyEn: v })} />
      <TextArea label="Body (CN)" value={value.bodyCn} onChange={(v) => onChange({ ...value, bodyCn: v })} />
      <Field
        label="Sort order"
        value={String(value.sortOrder)}
        onChange={(v) => onChange({ ...value, sortOrder: Number(v) || 0 })}
      />
      <div className="admin-form-actions">
        {onCancel ? (
          <button type="button" className="admin-btn admin-btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
        <button type="submit" className="admin-btn admin-btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <label className="admin-field">
      <span className="admin-field-label">{label}</span>
      <input className="admin-input" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

function TextArea({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <label className="admin-field">
      <span className="admin-field-label">{label}</span>
      <textarea className="admin-input admin-textarea" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}
