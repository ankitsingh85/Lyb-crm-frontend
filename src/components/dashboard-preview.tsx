import {
  ArrowUp, BarChart3, ChevronDown, Files, Handshake, House,
  Megaphone, UserRound, UsersRound, Workflow,
} from "./icons";
import { Brand } from "./brand";

const navigation = [
  { label: "Dashboard", icon: House },
  { label: "Leads", icon: UserRound },
  { label: "Contacts", icon: UsersRound },
  { label: "Marketing", icon: Megaphone },
  { label: "Automation", icon: Workflow },
  { label: "Reports", icon: Files },
];

const metrics = [
  { label: "Total Leads", value: "8,420", change: "+18.4%", icon: UsersRound },
  { label: "Conversions", value: "624", change: "+14.8%", icon: BarChart3 },
  { label: "Revenue", value: "₹12,45,000", change: "+26.3%", icon: Handshake },
];

const dates = ["1 Aug", "4 Aug", "7 Aug", "10 Aug", "13 Aug", "16 Aug", "19 Aug", "22 Aug", "25 Aug", "28 Aug"];
const growthLine = "M0 66 C11 66 15 67 24 65 C35 62 39 53 50 54 C57 54 61 59 72 56 C82 53 85 45 97 45 C107 45 109 53 121 51 C138 50 146 34 163 33 C178 31 181 42 195 39 C209 37 218 23 234 23 C250 22 254 29 269 27 C285 25 291 16 306 14 C322 13 331 12 346 1";
const lowLine = "M0 78 C14 79 21 77 31 76 C41 73 48 74 58 76 C70 78 78 70 90 70 C103 70 107 74 118 73 C134 74 146 66 159 66 C173 65 181 69 194 66 C209 64 217 58 232 58 C247 57 254 63 271 61 C285 58 292 53 308 53 C321 52 332 56 346 49";

function RobotMark() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 7V4m-3 0h6" stroke="#0b7f72" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M7 17H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2m26-8h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" fill="#32bda8" />
      <rect x="6" y="8" width="28" height="24" rx="10" fill="#f1fffc" stroke="#51b4a5" strokeWidth="1.8" />
      <rect x="9" y="11" width="22" height="18" rx="7.5" fill="#082c2e" />
      <rect x="13" y="16" width="4.4" height="6" rx="2.2" fill="#5de9d4" />
      <rect x="22.6" y="16" width="4.4" height="6" rx="2.2" fill="#5de9d4" />
      <path d="M18 24.5c1.3 1 2.7 1 4 0" stroke="#5de9d4" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M14 35h12l2 2H12l2-2Z" fill="#168675" />
    </svg>
  );
}

export function DashboardPreview({ variant }: { variant: "signup" | "login" }) {
  const fillId = `growth-fill-${variant}`;
  const baseId = `growth-base-${variant}`;

  return (
    <div className="tablet-scene" aria-hidden="true">
      <div className="tablet-halo" />
      <div className="tablet-frame">
        <div className="tablet-surface">
          <div className="mini-sidebar">
            <Brand compact />
            <div className="mini-navigation">
              {navigation.map(({ label, icon: Icon }, index) => (
                <div className={`mini-nav-item${index === 0 ? " mini-nav-item--active" : ""}`} key={label}>
                  <Icon /> <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mini-main">
            <div className="mini-toolbar"><span className="mini-search" /></div>
            <div className="mini-content">
              <div className="mini-greeting">Good Morning, Admin <span>👋</span></div>
              <div className="mini-metrics">
                {metrics.map(({ label, value, change, icon: Icon }) => (
                  <div className="mini-metric" key={label}>
                    <span className="mini-icon"><Icon /></span>
                    <div><span className="mini-metric-label">{label}</span><strong>{value}</strong><small><ArrowUp /> {change}</small></div>
                  </div>
                ))}
              </div>
              <div className="mini-chart">
                <div className="mini-chart-title"><strong>Lead Growth</strong><span>This Month <ChevronDown /></span></div>
                <div className="mini-chart-body">
                  <div className="mini-axis"><span>30k</span><span>25k</span><span>20k</span><span>10k</span><span>0</span></div>
                  <div className="mini-plot">
                    <svg viewBox="0 0 346 87" preserveAspectRatio="none" width="346" height="87">
                      <defs>
                        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                          <stop stopColor="#43ad99" stopOpacity=".70" /><stop offset="1" stopColor="#d9f3ee" stopOpacity=".47" />
                        </linearGradient>
                        <linearGradient id={baseId} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                          <stop stopColor="#77c6b8" stopOpacity=".53" /><stop offset="1" stopColor="#abddd4" stopOpacity=".21" />
                        </linearGradient>
                      </defs>
                      <path d="M0 4H346M0 24H346M0 44H346M0 64H346M0 86H346" stroke="#d7e6e6" strokeWidth=".5" />
                      <path d={`${growthLine} V87 H0 Z`} fill={`url(#${fillId})`} />
                      <path d={`${lowLine} V87 H0 Z`} fill={`url(#${baseId})`} />
                      <path d={growthLine} fill="none" stroke="#008d76" strokeWidth="1.1" />
                      <path d={lowLine} fill="none" stroke="#70bfaf" strokeWidth=".55" />
                    </svg>
                    <div className="mini-dates">{dates.map((date) => <span key={date}>{date}</span>)}</div>
                  </div>
                </div>
              </div>
              <div className="mini-bottom">
                <div className="mini-widget">
                  <span className="mini-icon mini-icon--robot"><RobotMark /></span>
                  <div><strong>AI Agents</strong><small className="mini-widget-active">Active</small></div>
                  <span className="mini-switch" />
                </div>
                <div className="mini-widget">
                  <span className="mini-icon"><UsersRound /></span>
                  <div><strong>Team &amp; Tasks</strong><small><b>48</b> Active Tasks</small></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
