import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";

const features = [
  {
    icon: "01",
    title: "Why upgrade your terminal?",
    body: "Understand exactly where macOS Terminal.app falls short — and when a GPU-accelerated terminal changes everything.",
    href: "/docs/why-not-default-terminal",
  },
  {
    icon: "02",
    title: "Ghostty vs iTerm2 — deep dive",
    body: "Rendering pipelines, architecture, latency benchmarks, and a 30-second decision rubric. Pick the right tool with confidence.",
    href: "/docs/ghostty-vs-iterm2/",
  },
  {
    icon: "03",
    title: "Get started in minutes",
    body: "Install, configure, theme, and master keybindings. Includes shell integration, Kitty graphics, and intermediate tips.",
    href: "/docs/getting-started/",
  },
  {
    icon: "04",
    title: "Troubleshoot common issues",
    body: "Option-as-Meta, Nerd Font rendering, SSH TERM compatibility, and config hot-reload — all solved.",
    href: "/docs/troubleshooting",
  },
];

function FeatureCard({ icon, title, body, href }) {
  return (
    <Link to={href} style={{ textDecoration: "none" }}>
      <div className="feature-card">
        <div className="feature-card__icon">{icon}</div>
        <div className="feature-card__title">{title}</div>
        <p className="feature-card__body">{body}</p>
      </div>
    </Link>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="A beginner to intermediate guide to Ghostty — the fastest, most native terminal emulator on macOS."
    >
      <header className="hero--ghostty">
        <div>
          <h1 className="hero__title">Ghostty Guide</h1>
          <p className="hero__subtitle">
            From macOS default Terminal to the fastest, most native terminal on
            the planet — a practical guide for developers.
          </p>
          <Link className="hero__cta" to="/docs/intro">
            Start Reading →
          </Link>
        </div>
      </header>
      <main>
        <div className="features-row">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
