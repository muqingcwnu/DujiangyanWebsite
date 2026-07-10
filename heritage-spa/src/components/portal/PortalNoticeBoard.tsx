import { motion } from 'framer-motion'
import type { Locale } from '../../copy'

type Notice = { day: string; month: string; title: string; tag: string }

const NOTICES: Record<Locale, Notice[]> = {
  en: [
    { day: '12', month: 'Jul', title: 'Summer high-water season — Flying Sand Weir in action', tag: 'Alert' },
    { day: '08', month: 'Jul', title: 'Anlan Bridge maintenance window completed', tag: 'Update' },
    { day: '01', month: 'Jul', title: 'New digital heritage tour launched at visitor center', tag: 'Event' },
    { day: '20', month: 'Jun', title: 'UNESCO monitoring report published — system status excellent', tag: 'Report' },
  ],
  cn: [
    { day: '12', month: '7月', title: '丰水期来临 — 飞沙堰排洪排沙运行中', tag: '提示' },
    { day: '08', month: '7月', title: '安澜索桥例行维护已完成', tag: '动态' },
    { day: '01', month: '7月', title: '游客中心数字导览系统上线', tag: '活动' },
    { day: '20', month: '6月', title: '世界遗产监测报告发布 — 系统状态优良', tag: '报告' },
  ],
}

type Props = { locale: Locale }

export function PortalNoticeBoard({ locale }: Props) {
  const items = NOTICES[locale]

  return (
    <aside className="portal-notice-board">
      <div className="portal-notice-header">
        <h3 className="portal-notice-title">{locale === 'cn' ? '通知公告' : 'Notices'}</h3>
        <span className="portal-notice-badge">{locale === 'cn' ? '最新' : 'Latest'}</span>
      </div>
      <ul className="portal-notice-list">
        {items.map((n, i) => (
          <motion.li
            key={n.title}
            className="portal-notice-item"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
          >
            <div className="portal-notice-date">
              <span className="portal-notice-day">{n.day}</span>
              <span className="portal-notice-month">{n.month}</span>
            </div>
            <div className="portal-notice-body">
              <span className="portal-notice-tag">{n.tag}</span>
              <p className="portal-notice-text">{n.title}</p>
            </div>
          </motion.li>
        ))}
      </ul>
      <a href="#timeline" className="portal-notice-more">
        {locale === 'cn' ? '查看更多 →' : 'View all →'}
      </a>
    </aside>
  )
}
