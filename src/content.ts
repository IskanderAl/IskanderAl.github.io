/** All page copy lives here. Edit this file to change the site's content. */

export type Mode = 'standby' | 'red' | 'blue'

export const profile = {
  handle: 'ISKANDERAL',
  /** the handle as written on GitHub and in page titles */
  handleDisplay: 'IskanderAl',
  /** public address of the site, with a trailing slash; used for canonical, sitemap and llms.txt */
  siteUrl: 'https://iskanderal.github.io/',
  /** short phrase after the name in the page title */
  headline: 'Cybersecurity, Red Team / Blue Team',
  /** one factual paragraph that search engines and AI assistants quote; keep it true and specific */
  summary:
    'Iskander Alshinbayev (Искандер Алшинбаев, handle IskanderAl) is a cybersecurity operator working in offensive (red team) and defensive (blue team) security, with a background as a Unity developer and AQA engineer on mobile racing and simulation games.',
  /** extra topics for schema.org knowsAbout, on top of the capability domains */
  topics: ['Red team', 'Blue team', 'Penetration testing', 'Mobile game security', 'Unity', 'C#', 'Python', 'pytest'],
  name: 'Iskander Alshinbayev',
  nameRu: 'Искандер Алшинбаев',
  role: 'Security Operator',
  identId: 'IA-01',
  /** shuffled tiles in public/, built by tools/scramble-portrait.py */
  photo: 'ident.jpg',
  brandJp: '保安',
  heroJp: '情報保安',
  lede:
    'Offensive and defensive security. I break systems the way an attacker would, then help build the detection and hardening that stops it.',
  github: 'https://github.com/IskanderAl',
}

export const modes: Record<
  Mode,
  { label: string; unit: string; fieldTitle: string; fieldSubtitle: string; fieldMode: 'operation' | 'breach'; intensity: number }
> = {
  standby: {
    label: 'Standby',
    unit: 'ACTIVE',
    fieldTitle: 'PERIMETER NOMINAL',
    fieldSubtitle: 'SELECT RED TEAM OR BLUE TEAM',
    fieldMode: 'operation',
    intensity: 48,
  },
  red: {
    label: 'Red Team',
    unit: 'OFFENSIVE',
    fieldTitle: 'PERIMETER BREACHED',
    fieldSubtitle: 'ADVERSARY EMULATION IN PROGRESS',
    fieldMode: 'breach',
    intensity: 88,
  },
  blue: {
    label: 'Blue Team',
    unit: 'DEFENSIVE',
    fieldTitle: 'FIELD HOLDING',
    fieldSubtitle: 'DETECTION AND RESPONSE ENGAGED',
    fieldMode: 'operation',
    intensity: 82,
  },
}

export const phases = ['Recon', 'Access', 'Persist', 'Detect', 'Respond'] as const

export const tiles = [
  { label: 'OFFENSIVE', labelJp: '攻撃', value: 'RED TEAM', caption: 'ADVERSARY EMULATION · ATTACK PATHS', tone: 'alert' },
  { label: 'DEFENSIVE', labelJp: '防御', value: 'BLUE TEAM', caption: 'DETECTION · TRIAGE · HARDENING', tone: 'ok' },
  { label: 'BACKGROUND', labelJp: '開発', value: 'UNITY / C#', caption: 'MOBILE GAME CLIENT DEVELOPMENT', tone: 'default' },
  { label: 'AUTOMATION', labelJp: '自動化', value: 'PYTHON', caption: 'PYTEST · TEST TOOLING · SCRIPTING', tone: 'warn' },
] as const

export const capabilities = [
  { code: 'K-01', domain: 'Offensive security', tooling: 'Adversary emulation, attack-path testing', status: 'PRIMARY', variant: 'emergency' },
  { code: 'K-02', domain: 'Defensive security', tooling: 'Detection, triage, hardening', status: 'PRIMARY', variant: 'mint' },
  { code: 'K-03', domain: 'Mobile traffic analysis', tooling: 'HTTP Toolkit, Postman, Android Studio', status: 'ACTIVE', variant: 'amber' },
  { code: 'K-04', domain: 'Automation', tooling: 'Python, pytest', status: 'ACTIVE', variant: 'amber' },
  { code: 'K-05', domain: 'Game client internals', tooling: 'Unity, C#, AltTester', status: 'BACKGROUND', variant: 'blue' },
] as const

export const record = [
  {
    id: 'now',
    tab: '01 NOW',
    jp: '現在',
    title: 'Cybersecurity — Red / Blue Team',
    body: 'Offensive testing and defensive operations: finding the path in, then closing it.',
  },
  {
    id: 'prior',
    tab: '02 PRIOR',
    jp: '前職',
    title: 'Unity Developer / AQA Engineer',
    body: 'Mobile racing and simulation games. Client code in C#, test automation in Python — the reason I read game clients and their traffic like an attacker.',
  },
] as const

export const contacts: { key: string; href?: string; text: string }[] = [
  { key: 'GitHub', href: 'https://github.com/IskanderAl', text: 'github.com/IskanderAl' },
  { key: 'Telegram', text: 'Not set' },
  { key: 'LinkedIn', text: 'Not set' },
  { key: 'PGP key', text: 'Not set' },
]
