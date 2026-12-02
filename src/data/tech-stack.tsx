import type { IconType } from "react-icons";
import {
  SiBun,
  SiDiscord,
  SiElectron,
  SiFastapi,
  SiGo,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRoblox,
  SiRust,
  SiSqlite,
  SiSvelte,
  SiTailwindcss,
  SiTauri,
  SiTypescript,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";

export interface TechItem {
  name: string;
  Icon: IconType;
}

export const techStack: TechItem[] = [
  { name: "TypeScript", Icon: SiTypescript },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Electron", Icon: SiElectron },
  { name: "Tauri", Icon: SiTauri },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Bun", Icon: SiBun },
  { name: "Rust", Icon: SiRust },
  { name: "Go", Icon: SiGo },
  { name: "Python", Icon: SiPython },
  { name: "FastAPI", Icon: SiFastapi },
  { name: "Svelte", Icon: SiSvelte },
  { name: "Vue.js", Icon: SiVuedotjs },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Vite", Icon: SiVite },
  { name: "SQLite", Icon: SiSqlite },
  { name: "Discord.js", Icon: SiDiscord },
  { name: "Roblox", Icon: SiRoblox },
];
