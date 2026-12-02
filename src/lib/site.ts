export const siteConfig = {
  name: "NonLooped",
  title: "NonLooped | Full-Stack Developer & Digital Artist",
  shortTitle: "NonLooped",
  description:
    "Full-stack developer and digital artist building desktop apps, agentic workspaces, developer tools, web apps, and Roblox worlds. 50M+ game visits, 200+ clients, 8+ years shipping end to end.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://nonlooped.xyz",
  locale: "en_US",
  email: "hi@nonlooped.xyz",
  twitter: {
    handle: "@nonlooped",
    url: "https://x.com/nonlooped",
  },
  github: {
    handle: "nonlooped",
    url: "https://github.com/nonlooped",
  },
  discord: "@nonlooped",
  jobTitle: "Full-Stack Developer & Digital Artist",
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "Electron",
    "Node.js",
    "Bun",
    "Rust",
    "Python",
    "Luau",
    "Agentic systems",
    "Desktop applications",
    "Developer tools",
    "Roblox development",
    "UI engineering",
  ],
} as const;

export function absoluteUrl(path = ""): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
