import type { ComponentProps, ReactNode } from "react";

type IconProps = ComponentProps<"svg"> & { size?: number };
export type LucideIcon = (props: IconProps) => ReactNode;

const paths: Record<string, ReactNode> = {
  ArrowUp: <path d="m7 14 5-5 5 5M12 9v10" />,
  BarChart3: <><path d="M3 3v18h18" /><path d="M18 17V9M13 17V5M8 17v-3" /></>,
  Building2: <><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /><path d="M8 9h2m-2 4h2m-2 4h2m7-2h1" /></>,
  Check: <path d="m5 12 4 4L19 6" />,
  ChevronDown: <path d="m6 9 6 6 6-6" />,
  CircleAlert: <><circle cx="12" cy="12" r="10" /><path d="M12 8v4m0 4h.01" /></>,
  CircleCheck: <><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></>,
  Eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  EyeOff: <><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-3 3.8M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7a10 10 0 0 0 3-.5" /></>,
  Files: <><path d="M8 8V3h12v14h-5M4 7h12v14H4z" /><path d="M7 11h6m-6 4h6" /></>,
  Handshake: <><path d="m2 9 4-4 5 2 3-1 8 4-3 3-5-2-4 5-3-2-3 2-3-4z" /><path d="m8 13 3 3m2-5 4 3" /></>,
  House: <><path d="m3 10 9-7 9 7v10H3z" /><path d="M9 20v-7h6v7" /></>,
  KeyRound: <><circle cx="8" cy="15" r="5" /><path d="m11.5 11.5 9-9m-4 4 3 3m-6 0 3 3" /></>,
  Layers3: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  LockKeyhole: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3" /></>,
  Mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  Megaphone: <><path d="m3 11 18-6v14L3 13zM7 14l2 7h4l-2-6" /></>,
  ShieldCheck: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  UserRound: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></>,
  UsersRound: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  Workflow: <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M6 9v3a3 3 0 0 0 3 3h6m0-9h-3a3 3 0 0 0-3 3v3" /></>,
  X: <path d="m18 6-12 12M6 6l12 12" />,
  Zap: <path d="m13 2-3 9h7l-6 11 1-9H5z" />,
};

function makeIcon(name: string) {
  return function Icon({ size = 24, ...props }: IconProps) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[name]}</svg>;
  };
}

export const ArrowUp = makeIcon("ArrowUp");
export const BarChart3 = makeIcon("BarChart3");
export const Building2 = makeIcon("Building2");
export const Check = makeIcon("Check");
export const ChevronDown = makeIcon("ChevronDown");
export const CircleAlert = makeIcon("CircleAlert");
export const CircleCheck = makeIcon("CircleCheck");
export const Eye = makeIcon("Eye");
export const EyeOff = makeIcon("EyeOff");
export const Files = makeIcon("Files");
export const Handshake = makeIcon("Handshake");
export const House = makeIcon("House");
export const KeyRound = makeIcon("KeyRound");
export const Layers3 = makeIcon("Layers3");
export const LockKeyhole = makeIcon("LockKeyhole");
export const Mail = makeIcon("Mail");
export const Megaphone = makeIcon("Megaphone");
export const ShieldCheck = makeIcon("ShieldCheck");
export const UserRound = makeIcon("UserRound");
export const UsersRound = makeIcon("UsersRound");
export const Workflow = makeIcon("Workflow");
export const X = makeIcon("X");
export const Zap = makeIcon("Zap");
