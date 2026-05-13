import { Link } from 'react-router-dom';
import Button from '../components/Button/Button';
import { navGroups } from '../components/SideNav/SideNav';
import './Home.scss';

const componentGroups = navGroups.filter((g) => g.label !== null);
const componentCount = componentGroups.flatMap((g) => g.links).length;
const categoryCount = componentGroups.length;

const features = [
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Accessible by default',
    desc: 'Every component follows WAI-ARIA guidelines so all users get a great experience, whatever input they use.',
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
    title: 'Dark mode ready',
    desc: 'Built on CSS custom properties — themes switch instantly with zero configuration.',
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: 'Zero dependencies',
    desc: 'Tree-shakeable components that add zero bloat to your bundle — just copy, paste, and ship.',
  },
];

export default function Home() {
  return (
    <div className="home">
      <div className="home-blobs" aria-hidden="true">
        <div className="home-blob home-blob--1" />
        <div className="home-blob home-blob--2" />
      </div>

      <section className="home-hero">
        <h1>
          Components that
          <br />
          <span className="home-accent">just work</span>
        </h1>
        <p className="home-sub">
          Easy to use, fully customisable, professionally designed React components — ready to drop
          into any project.
        </p>
        <div className="home-actions">
          <Link to="/button" className="button-primary">
            Browse components
          </Link>
          <Link to="/button" className="home-ghost-link">
            See all components →
          </Link>
        </div>
      </section>

      <section className="home-preview">
        <div className="home-preview-inner">
          <Button variant="primary" size="lg">
            Primary
          </Button>
          <Button variant="secondary" size="lg">
            Secondary
          </Button>
          <Button variant="outline" size="lg">
            Outline
          </Button>
          <Button variant="ghost" size="lg">
            Ghost
          </Button>
        </div>
        <p className="home-preview-caption">Drop-in React components with full theme support</p>
      </section>

      <section className="home-features">
        {features.map(({ icon, title, desc }) => (
          <article className="home-feature-card" key={title}>
            <div className="home-feature-icon">{icon}</div>
            <h2>{title}</h2>
            <p>{desc}</p>
          </article>
        ))}
      </section>

      <section className="home-stats">
        <div className="home-stat">
          <span>{componentCount}</span>Components
        </div>
        <div className="home-stat">
          <span>{categoryCount}</span>Categories
        </div>
        <div className="home-stat">
          <span>0</span>Dependencies
        </div>
      </section>
    </div>
  );
}
