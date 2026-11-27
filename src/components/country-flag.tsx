import type { ReactNode } from "react";

const flagArt: Record<string, ReactNode> = {
  IN: <><path fill="#ff9933" d="M0 0h30v10H0z"/><path fill="#fff" d="M0 10h30v10H0z"/><path fill="#138808" d="M0 20h30v10H0z"/><circle cx="15" cy="15" r="4" fill="none" stroke="#000080" strokeWidth=".8"/><circle cx="15" cy="15" r=".7" fill="#000080"/></>,
  AU: <><path fill="#012169" d="M0 0h30v30H0z"/><path stroke="#fff" strokeWidth="5" d="m0 0 14 14m0-14L0 14"/><path stroke="#c8102e" strokeWidth="2" d="m0 0 14 14m0-14L0 14"/><path fill="#fff" d="M0 0h6v14H0zm0 5h14v5H0z"/><path fill="#c8102e" d="M0 0h3v14H0zm0 6h14v3H0z"/><path fill="#fff" d="M22 4l1 3 3-1-2 3 2 2-3-.3-1 3-1-3-3 .3 2-2-2-3 3 1zM17 20l.7 2 2-.7-1.4 1.7 1.5 1.4-2-.3-.8 2-.7-2-2 .3 1.5-1.4-1.4-1.7 2 .7z"/></>,
  BR: <><path fill="#009739" d="M0 0h30v30H0z"/><path fill="#ffdf00" d="m15 3 12 12-12 12L3 15z"/><circle cx="15" cy="15" r="6.2" fill="#002776"/><path stroke="#fff" strokeWidth="1.1" d="M9 13q6-2 12 1"/></>,
  CA: <><path fill="#d80621" d="M0 0h7v30H0zm23 0h7v30h-7z"/><path fill="#fff" d="M7 0h16v30H7z"/><path fill="#d80621" d="m15 5 2 4 3-1-1 4 3 2-4 1v7h-6v-7l-4-1 3-2-1-4 3 1z"/></>,
  FR: <><path fill="#002395" d="M0 0h10v30H0z"/><path fill="#fff" d="M10 0h10v30H10z"/><path fill="#ed2939" d="M20 0h10v30H20z"/></>,
  DE: <><path d="M0 0h30v10H0z"/><path fill="#d00" d="M0 10h30v10H0z"/><path fill="#ffce00" d="M0 20h30v10H0z"/></>,
  ID: <><path fill="#ce1126" d="M0 0h30v15H0z"/><path fill="#fff" d="M0 15h30v15H0z"/></>,
  JP: <><path fill="#fff" d="M0 0h30v30H0z"/><circle cx="15" cy="15" r="7" fill="#bc002d"/></>,
  NG: <><path fill="#008751" d="M0 0h10v30H0zM20 0h10v30H20z"/><path fill="#fff" d="M10 0h10v30H10z"/></>,
  PK: <><path fill="#01411c" d="M0 0h30v30H0z"/><path fill="#fff" d="M0 0h7v30H0z"/><circle cx="17" cy="15" r="8" fill="#fff"/><circle cx="20" cy="13" r="7" fill="#01411c"/><path fill="#fff" d="m22 6 1.2 3 3-.8-1.8 2.5 2.2 2-3-.3-1.2 2.8-1-3z"/></>,
  SG: <><path fill="#ed2939" d="M0 0h30v15H0z"/><path fill="#fff" d="M0 15h30v15H0z"/><circle cx="9" cy="7" r="4" fill="#fff"/><circle cx="10.5" cy="6.5" r="3.3" fill="#ed2939"/><circle cx="15" cy="4" r=".8" fill="#fff"/><circle cx="17.5" cy="6" r=".8" fill="#fff"/><circle cx="17" cy="9" r=".8" fill="#fff"/><circle cx="13" cy="9" r=".8" fill="#fff"/></>,
  ZA: <><path fill="#de3831" d="M0 0h30v11H0z"/><path fill="#002395" d="M0 19h30v11H0z"/><path fill="#fff" d="M0 10h30v10H0z"/><path fill="#007a4d" d="M0 8h8l12 7-12 7H0l13-7z"/><path fill="#ffb612" d="M0 6h8l15 9-15 9H0l16-9z"/><path fill="#000" d="M0 9h6l10 6-10 6H0l11-6z"/></>,
  AE: <><path fill="#00732f" d="M0 0h30v10H0z"/><path fill="#fff" d="M0 10h30v10H0z"/><path fill="#000" d="M0 20h30v10H0z"/><path fill="#ff0000" d="M0 0h8v30H0z"/></>,
  GB: <><path fill="#012169" d="M0 0h30v30H0z"/><path stroke="#fff" strokeWidth="6" d="m0 0 30 30M30 0 0 30"/><path stroke="#c8102e" strokeWidth="2" d="m0 0 30 30M30 0 0 30"/><path fill="#fff" d="M12 0h6v30h-6zM0 12h30v6H0z"/><path fill="#c8102e" d="M13.5 0h3v30h-3zM0 13.5h30v3H0z"/></>,
  US: <><path fill="#b22234" d="M0 0h30v30H0z"/><path stroke="#fff" strokeWidth="2.3" d="M0 3h30M0 8h30M0 13h30M0 18h30M0 23h30M0 28h30"/><path fill="#3c3b6e" d="M0 0h13v16H0z"/>{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={1.5 + (i % 3) * 4} cy={2 + Math.floor(i / 3) * 4} r=".7" fill="#fff" />)}</>,
};

export function CountryFlag({ country, className }: { country: string; className?: string }) {
  return <svg className={className} viewBox="0 0 30 30" role="img" aria-label={`${country} flag`} xmlns="http://www.w3.org/2000/svg">{flagArt[country] ?? <><path fill="#ddd" d="M0 0h30v30H0z"/><text x="15" y="20" textAnchor="middle" fontSize="12" fill="#333">{country}</text></>}</svg>;
}
