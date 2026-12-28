import type { TechIconKey } from '../../data/types';
import type { IconType } from 'react-icons';
import {
  SiDart,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGreensock,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

const ICON_MAP: Record<TechIconKey, IconType> = {
  flutter: SiFlutter,
  dart: SiDart,
  firebase: SiFirebase,
  sqlite: SiSqlite,
  python: SiPython,
  pandas: SiPandas,
  sql: SiPostgresql,
  react: SiReact,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  gsap: SiGreensock,
  git: SiGit,
  figma: SiFigma,
};

interface TechIconProps {
  iconKey?: TechIconKey;
  className?: string;
}

export function TechIcon({ iconKey, className = 'h-4 w-4' }: TechIconProps) {
  if (!iconKey) return null;
  const Icon = ICON_MAP[iconKey];
  if (!Icon) return null;
  return <Icon aria-hidden="true" className={className} />;
}
