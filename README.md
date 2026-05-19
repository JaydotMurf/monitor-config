# Monitor Configuration

Interactive standing desk monitor layout and app assignments.
Cross-platform reference for macOS and Windows workstations.

## Hardware

| Monitor | Position | Orientation | Role |
|---|---|---|---|
| 32" Dell Curved | Center | Landscape | Main workspace |
| 27" Dell | Left | Landscape | Reference & comms |
| 27" Dell | Right | Portrait (rotated 90°) | Logs & docs |

## Local Development

```bash
cd ~/dev/personal/monitor-config
npm install
npm run dev
```

App runs at http://localhost:5173

## Updating App Assignments

All app data lives in one file: `src/data/monitors.js`

Each app entry:
```js
{ name: 'Claude', icon: '🟠', os: OS.BOTH }
// os values: OS.MAC | OS.WIN | OS.BOTH
```

## Stack

- Vite + React 18
- Inline styles, no framework dependencies
- JetBrains Mono + Syne (Google Fonts)
- GitHub Actions → GitHub Pages
