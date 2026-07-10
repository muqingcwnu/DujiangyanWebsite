import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

type Props = {
  label?: string
  title: string
  subtitle: string
  moreHref?: string
  moreLabel?: string
  centered?: boolean
}

const easeOut = [0.22, 1, 0.36, 1] as const

export function PortalSectionTitle({
  label,
  title,
  subtitle,
  moreHref,
  moreLabel,
  centered = false,
}: Props) {
  return (
    <motion.div
      className={`tit1 ${centered ? 'tit1c' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      {!centered ? (
        <motion.div
          className="tit1-line tit1-line-l"
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
        />
      ) : null}

      <div className="tit1-center">
        {label ? (
          <motion.span
            className="tit1-label"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15, ease: easeOut }}
          >
            {label}
          </motion.span>
        ) : null}
        <div className="tit1-text">
          <motion.h4
            initial={{ opacity: 0, x: centered ? 0 : -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2, ease: easeOut }}
          >
            {title}
          </motion.h4>
          <motion.h6
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.28em' }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.28, ease: easeOut }}
          >
            {subtitle}
          </motion.h6>
        </div>
      </div>

      {!centered ? (
        <motion.div
          className="tit1-line tit1-line-r"
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
        />
      ) : null}

      {moreHref && moreLabel ? (
        moreHref.startsWith('/') ? (
          <Link to={moreHref} className="tit1-more">
            <span>{moreLabel}</span>
          </Link>
        ) : (
          <a href={moreHref} className="tit1-more">
            <span>{moreLabel}</span>
          </a>
        )
      ) : null}
    </motion.div>
  )
}
