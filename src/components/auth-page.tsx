import { BarChart3, Check, Layers3, Zap } from "./icons";
import { AuthForm, type AuthMode } from "./auth-form";
import { Brand } from "./brand";
import { DashboardPreview } from "./dashboard-preview";

const features = [
  { name: "AI Agents", description: "WhatsApp & Voice automation", icon: Zap },
  { name: "Lead Management", description: "Track, nurture & convert", icon: BarChart3 },
  { name: "Marketing Automation", description: "Campaigns, workflow & more", icon: Layers3 },
];

const benefits = [
  "AI-powered lead management",
  "Automated WhatsApp & voice follow-ups",
  "Team collaboration & task tracking",
  "Campaigns, reports and more",
];

function StageWaves({ mode }: { mode: AuthMode }) {
  const signup = mode === "signup";
  return (
    <svg className="stage-waves" viewBox={`0 0 1536 ${signup ? 530 : 482}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="stage-wave" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#86ccc4" stopOpacity=".41" />
          <stop offset=".46" stopColor="#94d4cd" stopOpacity=".57" />
          <stop offset="1" stopColor="#c4e9e6" stopOpacity=".28" />
        </linearGradient>
        <linearGradient id="stage-sweep" x1="0" y1="0" x2="1" y2=".3">
          <stop stopColor="#6fc1b6" stopOpacity=".23" />
          <stop offset=".51" stopColor="#62b8ad" stopOpacity=".42" />
          <stop offset="1" stopColor="#a3dbd4" stopOpacity="0" />
        </linearGradient>
      </defs>
      {signup ? (
        <>
          <path d="M804-5C725 62 667 164 602 252 550 322 512 340 453 371 382 409 345 497 281 532H605C692 480 721 393 804 336 923 254 1002 154 1101-5Z" fill="url(#stage-wave)" />
          <path d="M284 531c52-26 92-66 146-63 51 1 84 32 138 42 64 12 125-30 173-65 46-34 83-81 139-105l47 192Z" fill="url(#stage-sweep)" />
        </>
      ) : (
        <>
          <path d="M286 484c63-25 101-67 157-102 69-44 113-58 172-125 52-60 77-132 137-187 44-41 98-59 143-49 64 14 86 65 56 143-32 84-60 139-137 190-66 44-152 73-213 130Z" fill="url(#stage-wave)" />
          <path d="M284 484c51-20 108-60 160-60 50-1 88 28 133 36 78 15 119-42 180-72 55-27 95-51 139-78l49 174Z" fill="url(#stage-sweep)" />
        </>
      )}
    </svg>
  );
}

export function AuthPage({ mode }: { mode: AuthMode }) {
  const signup = mode === "signup";

  return (
    <main className={`auth-stage auth-stage--${mode}`}>
      <StageWaves mode={mode} />
      <div className="stage-inner">
        <div className="promo">
          <Brand />
          <div className="promo-copy">
            {signup ? (
              <>
                <h1>Grow Your Business<br />with <span>AI-Powered CRM</span></h1>
                <p>Capture leads, automate follow-ups, manage your team and close more deals — all in one place.</p>
              </>
            ) : (
              <>
                <h1>Welcome Back to<br /><span>LybCRM</span></h1>
                <p>Log in to manage your leads, campaigns, team and automations in one place.</p>
              </>
            )}
          </div>
          {signup ? (
            <ul className="promo-features" aria-label="LybCRM features">
              {features.map(({ name, description, icon: Icon }) => (
                <li key={name}>
                  <span className="feature-icon"><Icon aria-hidden="true" /></span>
                  <span><strong>{name}</strong><small>{description}</small></span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="promo-features promo-features--check" aria-label="Workspace benefits">
              {benefits.map((benefit) => (
                <li key={benefit}><span className="benefit-check"><Check aria-hidden="true" /></span>{benefit}</li>
              ))}
            </ul>
          )}
          <DashboardPreview variant={mode} />
        </div>
        <AuthForm key={mode} mode={mode} />
      </div>
    </main>
  );
}
