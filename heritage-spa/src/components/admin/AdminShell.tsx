import { Link } from 'react-router-dom'

type Props = {
  title: string
  subtitle?: string
  kicker?: string
  user?: string
  children: React.ReactNode
  actions?: React.ReactNode
}

export function AdminShell({ title, subtitle, kicker, user, children, actions }: Props) {
  return (
    <div className="admin-site portal-site heritage-paper min-h-screen text-ink font-en">
      <header className="admin-header">
        <div className="wp admin-header-inner">
          <div className="admin-brand">
            <Link to="/en" className="admin-brand-link">
              <span className="admin-brand-mark" aria-hidden>
                堰
              </span>
              <span className="admin-brand-text">
                <span className="admin-brand-kicker">{kicker ?? 'Dujiangyan Heritage'}</span>
                <span className="admin-brand-title">{title}</span>
              </span>
            </Link>
            {subtitle ? <p className="admin-header-sub">{subtitle}</p> : null}
            {user ? (
              <p className="admin-header-user">
                <span className="admin-user-dot" aria-hidden />
                Signed in as <strong>{user}</strong>
              </p>
            ) : null}
          </div>
          {actions ? <div className="admin-header-actions">{actions}</div> : null}
        </div>
      </header>

      <main className="admin-main">{children}</main>

      <footer className="admin-footer">
        <div className="wp admin-footer-inner">
          <span>Heritage CMS · Spring Boot API</span>
          <Link to="/en">← Back to public site</Link>
        </div>
      </footer>
    </div>
  )
}

export function AdminButton({
  variant = 'secondary',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' }) {
  return (
    <button type="button" className={`admin-btn admin-btn-${variant}`} {...props}>
      {children}
    </button>
  )
}

export function AdminLinkButton({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="admin-btn admin-btn-secondary">
      {children}
    </Link>
  )
}
