export const DISCORD_ID = '1508400186622218250';

// Set to a string like 'VENOME' to override the Hero/Navbar brand wordmark,
// or keep null to derive it dynamically from your live Lanyard profile.
export const HERO_TITLE_OVERRIDE = null;

// Optional custom banner URL (or Lanyard KV `banner`).
// Leave null to automatically render your Discord nameplate or monochrome avatar backdrop.
export const CUSTOM_BANNER_URL = null;

// Spotify album track audio ("FUNK TAKA" from open.spotify.com/album/1rrOSTWKuSmfuGZaNiN1FW)
// Can also be overridden dynamically via Lanyard KV `music`.
export const CUSTOM_AUDIO_URL =
  'https://p.scdn.co/mp3-preview/5056c6da5e664080f006b74b63aaf08e4ed2f8cf';

export const AUDIO_TRACK_META = {
  title: 'FUNK TAKA',
  artist: 'ICEDMANE, DYSMANE',
  albumUrl: 'https://open.spotify.com/album/1rrOSTWKuSmfuGZaNiN1FW',
};

// Social icon grid (centered icons for verified user profiles).
// Any link can also be overridden dynamically via Lanyard KV (e.g., kv.github, kv.instagram).
export const SOCIAL_LINKS = [
  {
    id: 'discord',
    label: 'Discord',
    url: `https://discord.com/users/${DISCORD_ID}`,
    kvKey: 'discord',
    copyValue: 'venome03',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/shuvo.oovi',
    kvKey: 'instagram',
  },
  {
    id: 'spotify',
    label: 'Spotify',
    url: 'https://open.spotify.com/user/316p65leybhjfsnwjjcjbi7nzo34',
    kvKey: 'spotify',
  },
  {
    id: 'steam',
    label: 'Steam',
    url: 'https://steamcommunity.com/profiles/76561198645616921/home',
    kvKey: 'steam',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/venome0880-glitch',
    kvKey: 'github',
  },
  {
    id: 'roblox',
    label: 'Roblox',
    url: 'https://www.roblox.com/users/12097388738/profile',
    kvKey: 'roblox',
  },
  {
    id: 'soundcloud',
    label: 'SoundCloud',
    url: 'https://soundcloud.com/venome-22',
    kvKey: 'soundcloud',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    url: 'https://www.pinterest.com/venome0880/',
    kvKey: 'pinterest',
  },
  {
    id: 'twitch',
    label: 'Twitch',
    url: 'https://www.twitch.tv/vennome0880',
    kvKey: 'twitch',
  },
];

// Showcase items displayed inside the tilted 3D Architecture Matrix.
// Customize titles, descriptions, domains, and links as needed.
export const SHOWCASE_PROJECTS = [
  {
    id: 'lanyard-nexus',
    status: 'ONLINE',
    tech: 'React',
    category: 'Live Platform',
    title: 'LANYARD PRESENCE CORE',
    description:
      'Real-time WebSocket Discord presence relay streaming status, collectibles, Spotify playback, and custom activities with zero polling.',
    domain: 'lanyard.rest',
    url: `https://api.lanyard.rest/v1/users/${DISCORD_ID}`,
    featured: true,
    stack: ['WebSocket', 'React 18', 'Lanyard API', 'REST Hydration'],
  },
  {
    id: 'guild-sentinel',
    status: 'ONLINE',
    tech: 'Node.js',
    category: 'Verified Bot',
    title: 'SENTINEL SHARD ENGINE',
    description:
      'Distributed Discord gateway bot architecture supporting multi-guild auto-sharding, slash command routing, and low-latency moderation.',
    domain: 'discord.com/developers',
    url: `https://discord.com/users/${DISCORD_ID}`,
    featured: false,
    stack: ['Discord.js', 'Redis', 'Cluster Sharding', 'PostgreSQL'],
  },
  {
    id: 'telemetry-hud',
    status: 'ONLINE',
    tech: 'TypeScript',
    category: 'Web Dashboard',
    title: 'PULSE TELEMETRY HUD',
    description:
      'Dark-glass analytics and latency monitor aggregating gateway pings, uptime metrics, and API throughput across cloud regions.',
    domain: 'pulse.venome.dev',
    url: '#presence',
    featured: true,
    stack: ['TypeScript', 'WebSockets', 'Edge Workers', 'Charting'],
  },
  {
    id: 'cloud-relay',
    status: null,
    tech: 'Python',
    category: 'Automation',
    title: 'WEBHOOK DISPATCH RELAY',
    description:
      'Asynchronous event pipeline verifying signatures, transforming payloads, and routing real-time alerts into Discord channels.',
    domain: 'relay.venome.dev',
    url: '#contact',
    featured: false,
    stack: ['Python', 'AsyncIO', 'FastAPI', 'HMAC Auth'],
  },
  {
    id: 'voice-orchestrator',
    status: null,
    tech: 'Rust',
    category: 'Audio Engine',
    title: 'VOICE STREAM NODE',
    description:
      'High-efficiency Opus audio router delivering crystal-clear low-jitter playback queues and dynamic spatial filtering.',
    domain: 'audio.venome.dev',
    url: '#presence',
    featured: false,
    stack: ['Rust', 'Lavalink', 'Opus', 'UDP Transport'],
  },
  {
    id: 'edge-vault',
    status: 'ONLINE',
    tech: 'Next.js',
    category: 'Cloud Platform',
    title: 'EDGE GATEWAY API',
    description:
      'Zero-cold-start API gateway featuring sliding-window rate limiting, token validation, and sub-30ms global edge routing.',
    domain: 'api.venome.dev',
    url: '#contact',
    featured: true,
    stack: ['Next.js', 'Cloudflare Workers', 'KV Store', 'JWT'],
  },
  {
    id: 'token-guard',
    status: null,
    tech: 'Python',
    category: 'Security Tool',
    title: 'OAUTH & TOKEN AUDITOR',
    description:
      'Automated credential hygiene scanner validating bot scopes, expiring stale secrets, and auditing Discord permission matrices.',
    domain: 'audit.venome.dev',
    url: '#showcase',
    featured: false,
    stack: ['Python', 'OAuth2', 'REST API', 'CLI'],
  },
  {
    id: 'commerce-sync',
    status: null,
    tech: 'Laravel',
    category: 'Digital Store',
    title: 'DIGITAL FULFILLMENT HUB',
    description:
      'Automated license delivery and role-sync platform linking instant webhook checkouts with Discord community entitlements.',
    domain: 'store.venome.dev',
    url: '#contact',
    featured: false,
    stack: ['Laravel', 'Stripe Webhooks', 'Discord OAuth', 'MySQL'],
  },
  {
    id: 'media-pipeline',
    status: null,
    tech: 'Node.js',
    category: 'Pipeline Tool',
    title: 'ASSET RENDER QUEUE',
    description:
      'Headless media processing worker rendering dynamic profile banners, avatar frames, and SVG status cards on demand.',
    domain: 'cdn.venome.dev',
    url: '#presence',
    featured: false,
    stack: ['Node.js', 'Sharp', 'Canvas', 'S3 Cache'],
  },
  {
    id: 'rpc-bridge',
    status: 'ONLINE',
    tech: 'TypeScript',
    category: 'Desktop Client',
    title: 'LOCAL RPC BRIDGE',
    description:
      'Lightweight system tray daemon bridging IDE workspaces, active processes, and custom rich presence payloads cleanly.',
    domain: 'rpc.venome.dev',
    url: '#presence',
    featured: true,
    stack: ['TypeScript', 'IPC Socket', 'Discord RPC', 'Electron'],
  },
  {
    id: 'community-portal',
    status: null,
    tech: 'React',
    category: 'Portal UI',
    title: 'MEMBER ACCESS PORTAL',
    description:
      'Glassmorphic web portal for community verification, role assignment, ticket triage, and real-time announcement feeds.',
    domain: 'portal.venome.dev',
    url: '#contact',
    featured: false,
    stack: ['React', 'Tailwind', 'Discord OAuth2', 'REST'],
  },
  {
    id: 'shard-metrics',
    status: 'ONLINE',
    tech: 'Go',
    category: 'Telemetry Node',
    title: 'CLUSTER HEALTH MATRIX',
    description:
      'Lightweight Prometheus exporter and alerting daemon monitoring socket heartbeats, memory pressure, and guild latency.',
    domain: 'status.venome.dev',
    url: '#contact',
    featured: true,
    stack: ['Go', 'Prometheus', 'gRPC', 'Docker'],
  },
];

// Direct communication channels shown in the Contact card.
// Discord username updates automatically from Lanyard when available.
export const CONTACT_CONFIG = {
  instagram: {
    label: 'Instagram',
    subtitle: 'Fastest Direct Response',
    handle: '@shuvo.oovi',
    url: 'https://www.instagram.com/shuvo.oovi',
    kvKey: 'instagram',
  },
  discord: {
    label: 'Discord',
    subtitle: 'Realtime Dev Node',
    fallbackHandle: '@venome03',
    url: `https://discord.com/users/${DISCORD_ID}`,
  },
  email: {
    label: 'Email',
    subtitle: 'Direct Mail Protocol',
    address: 'venome0880@gmail.com',
    kvKey: 'email',
  },
};
