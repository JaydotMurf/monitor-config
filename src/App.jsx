import { useState } from 'react'
import { monitors, backgroundApps, rationale } from './data/monitors.js'

const OS_BADGE = { mac: '⌘', win: '⊞' }
const DESK_W = 820
const BASE_Y = 220

function filterApps(apps, osFilter) {
  if (osFilter === 'all') return apps
  return apps.filter(a => a.os === osFilter || a.os === 'both')
}

function AppPill({ app, color }) {
  const [hov, setHov] = useState(false)
  const badge = OS_BADGE[app.os]
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '5px',
        padding: '4px 10px', borderRadius: '8px', cursor: 'default',
        background: color + '15', border: `1px solid ${color}${hov ? '55' : '28'}`,
        color: '#e2e8f0', fontSize: '11px', fontFamily: 'var(--mono)',
        transform: hov ? 'scale(1.05)' : 'scale(1)',
        transition: 'transform 0.12s, border-color 0.12s',
      }}>
      <span style={{ fontSize: '12px', lineHeight: 1 }}>{app.icon}</span>
      <span>{app.name}</span>
      {badge && (
        <span style={{ fontSize: '9px', opacity: 0.55, background: color + '28', padding: '1px 4px', borderRadius: '3px' }}>
          {badge}
        </span>
      )}
    </span>
  )
}

function FrontView({ hovered, setHovered }) {
  const mons = [
    { key: 'left',   x: 80,  y: BASE_Y - 94,  w: 158, h: 90  },
    { key: 'center', x: 263, y: BASE_Y - 132, w: 274, h: 124 },
    { key: 'right',  x: 566, y: BASE_Y - 172, w: 120, h: 162 },
  ]
  return (
    <svg viewBox={`0 0 ${DESK_W} 285`} style={{ width: '100%', maxHeight: 285 }}>
      <defs>
        {['left', 'center', 'right'].map(k => (
          <linearGradient key={k} id={`sg-${k}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={monitors[k].color + '30'} />
            <stop offset="100%" stopColor="#0a0f1a" />
          </linearGradient>
        ))}
        <filter id="glow-f">
          <feGaussianBlur stdDeviation="4" result="cb" />
          <feMerge><feMergeNode in="cb" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="desk-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <rect x={40} y={BASE_Y} width={DESK_W - 80} height={14} rx="4" fill="url(#desk-grad)" stroke="#475569" strokeWidth="1" />
      <rect x={58} y={BASE_Y + 14} width={12} height={48} rx="2" fill="#1e293b" stroke="#475569" strokeWidth="1" />
      <rect x={DESK_W - 70} y={BASE_Y + 14} width={12} height={48} rx="2" fill="#1e293b" stroke="#475569" strokeWidth="1" />
      {mons.map(({ key, x, y, w, h }) => {
        const mon = monitors[key]
        const midX = x + w / 2
        const isH = hovered === key
        return (
          <g key={key} onMouseEnter={() => setHovered(key)} onMouseLeave={() => setHovered(null)}
            style={{ cursor: 'pointer' }} filter={isH ? 'url(#glow-f)' : undefined}>
            <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx="6"
              fill="#0a0f1a" stroke={mon.color} strokeWidth={isH ? 2.5 : 1.5} opacity={isH ? 1 : 0.85} />
            <rect x={x} y={y} width={w} height={h} rx="2" fill={`url(#sg-${key})`} />
            {mon.curved && <>
              <path d={`M ${x} ${y + 18} Q ${midX} ${y + 8} ${x + w} ${y + 18}`} stroke={mon.color} strokeWidth="1" fill="none" opacity="0.25" />
              <path d={`M ${x} ${y + h - 18} Q ${midX} ${y + h - 8} ${x + w} ${y + h - 18}`} stroke={mon.color} strokeWidth="1" fill="none" opacity="0.25" />
            </>}
            {mon.orientation === 'portrait'
              ? Array.from({ length: 11 }).map((_, i) => (
                  <rect key={i} x={x + 10} y={y + 12 + i * 13} width={w - 20} height={3} rx="1.5" fill={mon.color} opacity={0.05 + (i % 4) * 0.04} />
                ))
              : <>
                  <rect x={x + 10} y={y + 12} width={w * 0.5} height={5} rx="2" fill={mon.color} opacity="0.18" />
                  {Array.from({ length: 6 }).map((_, i) => (
                    <rect key={i} x={x + 10} y={y + 26 + i * 10} width={w - 20 - (i % 3) * 20} height={3} rx="1.5" fill={mon.color} opacity="0.09" />
                  ))}
                </>
            }
            <text x={midX} y={y + h / 2 - 8} textAnchor="middle" fill={mon.color}
              fontSize={key === 'center' ? 13 : 11} fontFamily="var(--mono)" fontWeight="700" opacity="0.95">
              {mon.label}
            </text>
            <text x={midX} y={y + h / 2 + 9} textAnchor="middle" fill={mon.color} fontSize="9" fontFamily="var(--mono)" opacity="0.6">
              {mon.role}
            </text>
            <rect x={x} y={y - 22} width={w} height={16} rx="3" fill={mon.color} opacity={isH ? 0.22 : 0.1} />
            <text x={midX} y={y - 10} textAnchor="middle" fill={mon.color} fontSize="9" fontFamily="var(--mono)" fontWeight="600">
              {mon.sub} · {mon.orientation === 'portrait' ? '↕ Portrait' : '↔ Landscape'}
            </text>
            <line x1={midX} y1={y + h + 5} x2={midX} y2={BASE_Y - 8} stroke="#475569" strokeWidth="1.5" />
            <rect x={midX - 7} y={BASE_Y - 10} width={14} height={12} fill="#1e293b" stroke="#475569" strokeWidth="1" />
            <rect x={midX - 24} y={BASE_Y} width={48} height={6} rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1" />
          </g>
        )
      })}
      <text x={DESK_W / 2} y={278} textAnchor="middle" fill="#334155" fontSize="10" fontFamily="var(--mono)">← Front View →</text>
    </svg>
  )
}

function TopDownView({ hovered, setHovered }) {
  const DX = 40, DY = 50, DW = DESK_W - 80, DH = 185, MD = 26
  const mons = [
    { key: 'left',   x: DX + 55,            w: 158, angle: -16 },
    { key: 'center', x: DX + 55 + 178,       w: 274, angle: 0   },
    { key: 'right',  x: DX + 55 + 178 + 294, w: 120, angle: 16  },
  ]
  return (
    <svg viewBox={`0 0 ${DESK_W} 305`} style={{ width: '100%', maxHeight: 305 }}>
      <defs>
        <radialGradient id="desk-top" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0a0f1a" />
        </radialGradient>
        <filter id="glow-t">
          <feGaussianBlur stdDeviation="3" result="cb" />
          <feMerge><feMergeNode in="cb" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect x={DX} y={DY} width={DW} height={DH} rx="8" fill="url(#desk-top)" stroke="#334155" strokeWidth="1.5" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={DX + 50 + i * 80} y1={DY + 10} x2={DX + 50 + i * 80} y2={DY + DH - 10} stroke="#1e3a5f" strokeWidth="0.5" opacity="0.3" />
      ))}
      {mons.map(({ key, x, w, angle }) => {
        const mon = monitors[key]
        const midX = x + w / 2
        const monY = DY + 22
        const isH = hovered === key
        return (
          <g key={key} transform={`rotate(${angle}, ${midX}, ${monY + MD / 2})`}
            onMouseEnter={() => setHovered(key)} onMouseLeave={() => setHovered(null)}
            style={{ cursor: 'pointer' }} filter={isH ? 'url(#glow-t)' : undefined}>
            <rect x={midX - 12} y={monY + MD + 2} width={24} height={14} rx="2" fill="#1e293b" stroke="#475569" strokeWidth="1" />
            <rect x={midX - 24} y={monY + MD + 14} width={48} height={6} rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1" />
            <rect x={x} y={monY} width={w} height={MD} rx="4"
              fill={isH ? mon.color : '#1e293b'} stroke={mon.color} strokeWidth={isH ? 2 : 1.5} opacity={isH ? 1 : 0.8} />
            {mon.curved && (
              <path d={`M ${x + 10} ${monY + 5} Q ${midX} ${monY + 2} ${x + w - 10} ${monY + 5}`}
                stroke={mon.color} strokeWidth="1.5" fill="none" opacity="0.5" />
            )}
            <text x={midX} y={monY + MD / 2 + 4} textAnchor="middle"
              fill={isH ? '#fff' : mon.color} fontSize="9" fontFamily="var(--mono)" fontWeight="600">
              {mon.sub}
            </text>
          </g>
        )
      })}
      {[
        { cx: DX + 55 + 79,             color: '#3B82F6' },
        { cx: DX + 55 + 178 + 137,      color: '#10B981' },
        { cx: DX + 55 + 178 + 294 + 60, color: '#F59E0B' },
      ].map(({ cx, color }, i) => (
        <line key={i} x1={cx} y1={DY + 75} x2={DESK_W / 2} y2={DY + DH + 52}
          stroke={color} strokeWidth="0.8" strokeDasharray="4,3" opacity="0.3" />
      ))}
      <ellipse cx={DESK_W / 2} cy={DY + DH + 58} rx="20" ry="11" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
      <circle cx={DESK_W / 2} cy={DY + DH + 42} r="9" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
      <text x={DESK_W / 2 + 32} y={DY + DH + 54} fill="#475569" fontSize="10" fontFamily="var(--mono)">You</text>
      <text x={DESK_W / 2} y={292} textAnchor="middle" fill="#334155" fontSize="10" fontFamily="var(--mono)">← Top-Down View →</text>
    </svg>
  )
}

function MonitorPanel({ monKey, isActive, osFilter }) {
  const mon = monitors[monKey]
  return (
    <div style={{
      borderRadius: '16px',
      border: `1px solid ${isActive ? mon.color : mon.color + '28'}`,
      background: isActive
        ? `linear-gradient(135deg, ${mon.color}18 0%, #0a0f1a 100%)`
        : `linear-gradient(135deg, ${mon.color}08 0%, #0a0f1a 100%)`,
      boxShadow: isActive ? `0 0 32px ${mon.color}18` : 'none',
      transition: 'all 0.2s',
    }}>
      <div style={{ padding: '16px', borderBottom: `1px solid ${mon.color}18` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: mon.color, flexShrink: 0 }} />
          <span style={{ fontWeight: 700, fontSize: '13px', color: mon.color, fontFamily: 'var(--mono)' }}>{mon.label}</span>
          <span style={{ marginLeft: 'auto', fontSize: '10px', padding: '2px 8px', borderRadius: '20px', background: mon.color + '20', color: mon.color, fontFamily: 'var(--mono)' }}>
            {mon.sub}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: '11px', color: '#64748b', paddingLeft: '18px' }}>{mon.role}</p>
        <p style={{ margin: '2px 0 0', fontSize: '10px', color: mon.color + '60', paddingLeft: '18px', fontFamily: 'var(--mono)' }}>
          {mon.orientation === 'portrait' ? '↕ Portrait' : '↔ Landscape'}
        </p>
      </div>
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {mon.groups.map(group => {
          const filtered = filterApps(group.apps, osFilter)
          if (filtered.length === 0) return null
          return (
            <div key={group.title}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px' }}>{group.icon}</span>
                <span style={{ fontSize: '10px', fontWeight: 600, color: '#475569', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {group.title}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {filtered.map(app => <AppPill key={app.name} app={app} color={mon.color} />)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function BackgroundSection({ osFilter }) {
  const [expanded, setExpanded] = useState(false)
  const filtered = backgroundApps.filter(a =>
    osFilter === 'all' || a.os === osFilter || a.os === 'both'
  )
  return (
    <div style={{ borderRadius: '16px', border: '1px solid #1e293b', background: '#0a0f1a', overflow: 'hidden' }}>
      <button onClick={() => setExpanded(e => !e)} style={{
        width: '100%', padding: '16px 20px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', background: 'none', border: 'none', cursor: 'pointer', color: '#e2e8f0',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '14px' }}>⚙️</span>
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#475569', fontFamily: 'var(--mono)' }}>Background & Utility Layer</span>
          <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '20px', background: '#1e293b', color: '#475569', fontFamily: 'var(--mono)' }}>
            {filtered.length} apps
          </span>
        </div>
        <span style={{ color: '#334155', fontSize: '11px' }}>{expanded ? '▲' : '▼'}</span>
      </button>
      {expanded && (
        <div style={{ padding: '0 20px 20px', borderTop: '1px solid #1e293b' }}>
          <p style={{ fontSize: '11px', color: '#334155', margin: '12px 0', fontFamily: 'var(--mono)' }}>
            Installed and running — not spatially assigned to any monitor.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {filtered.map(app => (
              <div key={app.name} style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 10px', borderRadius: '8px',
                background: '#1e293b', border: '1px solid #334155', fontSize: '11px', fontFamily: 'var(--mono)', color: '#94a3b8',
              }}>
                <span>{app.icon}</span>
                <span>{app.name}</span>
                {OS_BADGE[app.os] && (
                  <span style={{ fontSize: '9px', opacity: 0.5, background: '#334155', padding: '1px 4px', borderRadius: '3px' }}>
                    {OS_BADGE[app.os]}
                  </span>
                )}
                <span style={{ fontSize: '9px', color: '#475569' }}>· {app.note}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [view, setView] = useState('front')
  const [osFilter, setOsFilter] = useState('all')
  const [hovered, setHovered] = useState(null)

  const btn = (active, label, onClick, color = '#10B981') => (
    <button onClick={onClick} style={{
      padding: '6px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: 600,
      fontFamily: 'var(--mono)', cursor: 'pointer', transition: 'all 0.15s',
      background: active ? color : '#1e293b',
      color: active ? '#fff' : '#64748b',
      border: `1px solid ${active ? color : '#334155'}`,
    }}>
      {label}
    </button>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#020817', color: '#f8fafc', padding: '32px 24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ margin: '0 0 4px', fontSize: '24px', fontWeight: 800, fontFamily: 'var(--display)', color: '#f8fafc', letterSpacing: '-0.02em' }}>
            Monitor Configuration
          </h1>
          <p style={{ margin: '0 0 12px', fontSize: '12px', color: '#475569', fontFamily: 'var(--mono)' }}>
            Standing Desk · Dev + Data Engineering · App Assignments
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {['left', 'center', 'right'].map(k => (
              <span key={k} style={{
                fontSize: '11px', padding: '4px 12px', borderRadius: '20px',
                background: monitors[k].color + '15', color: monitors[k].color,
                border: `1px solid ${monitors[k].color}28`, fontFamily: 'var(--mono)',
              }}>
                {monitors[k].label} — {monitors[k].role}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {btn(view === 'front', '↔ Front', () => setView('front'))}
          {btn(view === 'top', '↕ Top-Down', () => setView('top'))}
          <div style={{ width: 1, height: 24, background: '#1e293b', margin: '0 4px' }} />
          {btn(osFilter === 'all', 'All',      () => setOsFilter('all'), '#6366f1')}
          {btn(osFilter === 'mac', '⌘ macOS',  () => setOsFilter('mac'), '#6366f1')}
          {btn(osFilter === 'win', '⊞ Windows',() => setOsFilter('win'), '#6366f1')}
          <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#334155', fontFamily: 'var(--mono)' }}>
            Hover diagram · Filter by OS
          </span>
        </div>
        <div style={{ borderRadius: '16px', border: '1px solid #1e293b', background: 'linear-gradient(145deg, #0f172a, #080d18)', padding: '16px', marginBottom: '20px' }}>
          {view === 'front'
            ? <FrontView hovered={hovered} setHovered={setHovered} />
            : <TopDownView hovered={hovered} setHovered={setHovered} />}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '16px' }}>
          {['left', 'center', 'right'].map(k => (
            <MonitorPanel key={k} monKey={k} isActive={hovered === k} osFilter={osFilter} />
          ))}
        </div>
        <div style={{ marginBottom: '16px' }}>
          <BackgroundSection osFilter={osFilter} />
        </div>
        <div style={{ borderRadius: '12px', border: '1px solid #1e293b', background: '#080d18', padding: '20px' }}>
          <p style={{ margin: '0 0 16px', fontSize: '10px', fontWeight: 600, color: '#334155', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'var(--mono)' }}>
            App Placement Rationale
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {rationale.map(({ app, color, note }) => (
              <div key={app} style={{ display: 'flex', gap: '12px', fontSize: '11px' }}>
                <span style={{ fontWeight: 700, color, flexShrink: 0, width: '168px', fontFamily: 'var(--mono)' }}>{app}</span>
                <span style={{ color: '#475569' }}>{note}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: '20px', display: 'flex', gap: '20px', fontSize: '11px', color: '#1e293b', fontFamily: 'var(--mono)' }}>
          <span>⌘ = macOS only</span>
          <span>⊞ = Windows only</span>
          <span>No badge = cross-platform</span>
        </div>
      </div>
    </div>
  )
}
