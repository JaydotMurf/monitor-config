// monitors.js — single source of truth for all app assignments
// os values: 'mac' | 'win' | 'both'

export const OS = { MAC: 'mac', WIN: 'win', BOTH: 'both' }

export const monitors = {
  left: {
    label: '27" Dell',
    sub: 'Landscape',
    role: 'Reference & Comms',
    color: '#3B82F6',
    orientation: 'landscape',
    groups: [
      {
        title: 'AI Assistants',
        icon: '🤖',
        apps: [
          { name: 'Claude',             icon: '🟠', os: OS.BOTH },
          { name: 'Google Gemini',      icon: '✦',  os: OS.MAC  },
          { name: 'ChatGPT',            icon: '⬡',  os: OS.MAC  },
          { name: 'Microsoft Copilot',  icon: '◈',  os: OS.WIN  },
        ],
      },
      {
        title: 'Communication',
        icon: '💬',
        apps: [
          { name: 'Discord',    icon: '🎮', os: OS.BOTH },
          { name: 'Slack',      icon: '💼', os: OS.MAC  },
          { name: 'MS Teams',   icon: '💼', os: OS.WIN  },
          { name: 'WhatsApp',   icon: '📱', os: OS.MAC  },
          { name: 'Signal',     icon: '🔒', os: OS.MAC  },
          { name: 'Proton Mail',icon: '📧', os: OS.MAC  },
        ],
      },
      {
        title: 'Media & Ambient',
        icon: '📺',
        apps: [
          { name: 'Brain.fm',       icon: '🧠', os: OS.MAC  },
          { name: 'YouTube',        icon: '▶️', os: OS.BOTH },
          { name: 'Soccer Streams', icon: '⚽', os: OS.BOTH },
          { name: 'Spotify',        icon: '🎵', os: OS.BOTH },
          { name: 'Steam',          icon: '🕹️', os: OS.MAC  },
        ],
      },
    ],
  },

  center: {
    label: '32" Dell Curved',
    sub: 'Primary',
    role: 'Main Workspace',
    color: '#10B981',
    orientation: 'landscape',
    curved: true,
    groups: [
      {
        title: 'Development',
        icon: '💻',
        apps: [
          { name: 'VS Code',          icon: '🖥️', os: OS.BOTH },
          { name: 'Docker Desktop',   icon: '🐳', os: OS.BOTH },
          { name: 'Jupyter Notebook', icon: '📓', os: OS.BOTH },
          { name: 'dbt Cloud / CLI',  icon: '🔧', os: OS.BOTH },
        ],
      },
      {
        title: 'Data & Browser',
        icon: '🗄️',
        apps: [
          { name: 'Primary Browser',     icon: '🌐', os: OS.BOTH },
          { name: 'Postman',             icon: '🔌', os: OS.BOTH },
          { name: 'DBeaver / TablePlus', icon: '🗄️', os: OS.BOTH },
          { name: 'Metabase / Grafana',  icon: '📊', os: OS.BOTH },
        ],
      },
      {
        title: 'Productivity Overlay',
        icon: '🎙️',
        apps: [
          { name: 'WisprFlow', icon: '🎙️', os: OS.MAC  },
          { name: 'Grammarly', icon: '✍️', os: OS.MAC  },
          { name: '1Password', icon: '🔐', os: OS.BOTH },
          { name: 'Raycast',   icon: '🔍', os: OS.MAC  },
        ],
      },
    ],
  },

  right: {
    label: '27" Dell',
    sub: 'Portrait',
    role: 'Logs & Docs',
    color: '#F59E0B',
    orientation: 'portrait',
    groups: [
      {
        title: 'Terminal & CLI',
        icon: '⌨️',
        apps: [
          { name: 'iTerm2',            icon: '⌨️', os: OS.MAC },
          { name: 'Windows Terminal',  icon: '⌨️', os: OS.WIN },
          { name: 'Claude Code',       icon: '🟠', os: OS.MAC },
          { name: 'tmux',              icon: '◫',  os: OS.MAC },
          { name: 'AWS CLI / eksctl',  icon: '☁️', os: OS.MAC },
          { name: 'kubectl / helm',    icon: '⎈',  os: OS.MAC },
          { name: 'Supabase CLI',      icon: '⚡', os: OS.MAC },
          { name: 'GitHub CLI (gh)',   icon: '⑂',  os: OS.MAC },
        ],
      },
      {
        title: 'Documentation',
        icon: '📄',
        apps: [
          { name: 'Notion',              icon: '📄', os: OS.MAC  },
          { name: 'Confluence',          icon: '📋', os: OS.BOTH },
          { name: 'GitHub PRs / Diffs',  icon: '⑂',  os: OS.BOTH },
          { name: 'API Docs / Swagger',  icon: '📘', os: OS.BOTH },
          { name: 'Stack Overflow',      icon: '🧩', os: OS.BOTH },
        ],
      },
      {
        title: 'Monitoring',
        icon: '📊',
        apps: [
          { name: 'Datadog / CloudWatch', icon: '📡', os: OS.BOTH },
          { name: 'htop',                 icon: '📊', os: OS.MAC  },
          { name: 'Job Dashboards',       icon: '🟢', os: OS.BOTH },
        ],
      },
    ],
  },
}

export const backgroundApps = [
  { name: 'Rectangle',               icon: '⬜', os: OS.MAC,  note: 'Window manager' },
  { name: 'Caffeine',                icon: '☕', os: OS.MAC,  note: 'Prevents display sleep' },
  { name: 'Tailscale',               icon: '🔗', os: OS.BOTH, note: 'Zero-config mesh VPN' },
  { name: 'ProtonVPN',               icon: '🛡️', os: OS.MAC,  note: 'Privacy VPN' },
  { name: 'Dropbox',                 icon: '📦', os: OS.BOTH, note: 'File sync' },
  { name: 'Proton Drive',            icon: '☁️', os: OS.MAC,  note: 'Encrypted cloud storage' },
  { name: 'OneDrive',                icon: '☁️', os: OS.WIN,  note: 'Microsoft file sync' },
  { name: 'Adobe Acrobat Pro',       icon: '📕', os: OS.MAC,  note: 'PDF editing' },
  { name: 'Inkscape',                icon: '🎨', os: OS.MAC,  note: 'Vector graphics' },
  { name: 'Power Automate Desktop',  icon: '⚙️', os: OS.WIN,  note: 'Windows workflow automation' },
  { name: 'Phone Link',              icon: '📱', os: OS.WIN,  note: 'Android/iOS bridge' },
  { name: 'Windows App',             icon: '🪟', os: OS.MAC,  note: 'RDP into Windows workstations' },
  { name: 'Microsoft Office',        icon: '📎', os: OS.BOTH, note: 'Productivity suite' },
  { name: 'Codexbar',                icon: '🔳', os: OS.MAC,  note: 'macOS utility' },
  { name: 'stow',                    icon: '🔗', os: OS.MAC,  note: 'Dotfiles symlink manager' },
  { name: 'Repomix',                 icon: '📦', os: OS.MAC,  note: 'Repo context packager for AI' },
]

export const rationale = [
  { app: 'Claude + Gemini + ChatGPT', color: '#3B82F6', note: 'Reference AI on the left while the IDE stays undisturbed on center.' },
  { app: 'Discord + Slack + Signal',  color: '#3B82F6', note: 'All comms in the ambient layer — notifications never compete with code.' },
  { app: 'WisprFlow + Grammarly',     color: '#10B981', note: 'Dictation and writing overlays fire where your cursor lives.' },
  { app: 'Postman + DBeaver',         color: '#10B981', note: 'Active API/DB work stays center alongside the IDE.' },
  { app: 'Claude Code + tmux',        color: '#F59E0B', note: 'CLI-first tools belong on portrait — long output reads top to bottom.' },
  { app: 'GitHub PRs + Notion',       color: '#F59E0B', note: 'Diffs and docs are vertical-scroll content. Portrait earns its keep.' },
]
