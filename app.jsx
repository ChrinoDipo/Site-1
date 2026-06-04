/* ===========================================================
   App — Welcome / Orientation / Sidebar shell + router
   =========================================================== */

const { useState, useEffect, useCallback } = React;

/* ---------- Welcome card (Page 1) ---------- */
function WelcomeCard({ onContinue }) {
  const [leaving, setLeaving] = useState(false);
  const handleClick = () => {
    setLeaving(true);
    setTimeout(onContinue, 520);
  };

  return (
    <div className={`stage factory ${leaving ? 'is-leaving' : ''}`}>
      <div className="halo-wrap fade-in-up">
        <div className={`glass-card welcome-card ${leaving ? 'morph-out' : ''}`}>
          <h1 className="welcome-hello">Bonjour, je suis</h1>
          <div className="welcome-name">Chrino DIPO</div>

          <p className="welcome-subline">
            Étudiant <strong>BUT QLIO</strong> à l'IUT de Nantes · En recherche d'une
            <strong> alternance en Méthodes Industrielles</strong>
          </p>

          <p className="welcome-tagline">
            « Optimiser les processus, améliorer la qualité,<br />
            faire progresser les organisations. »
          </p>

          <button className="pill-cta" onClick={handleClick}>
            <span className="avatar"></span>
            <span>Découvrir mon univers</span>
            <span className="arrow"><Icon.arrow /></span>
          </button>
        </div>
      </div>
    </div>);

}

/* ---------- Orientation card (Page 2) ---------- */
function OrientationCard({ onPick }) {
  const opts = [
  { id: 'about', icon: <Icon.compass />, label: 'Qui suis-je ?' },
  { id: 'parcours', icon: <Icon.cap />, label: 'Découvrir mon parcours' },
  { id: 'experiences', icon: <Icon.factory />, label: 'Explorer mes expériences' },
  { id: 'skills', icon: <Icon.chart />, label: 'Voir mes compétences' },
  { id: 'projects', icon: <Icon.rocket />, label: 'Découvrir mes projets' },
  { id: 'contact', icon: <Icon.mail />, label: 'Me contacter' },
  { id: 'curious', icon: <Icon.eye />, label: 'Je suis simplement curieux' }];


  return (
    <div className="stage factory factory-qualite">
      <div className="halo-wrap fade-in-up">
        <div className="glass-card orient-card">
          <p className="orient-title">
            <strong>Bienvenue.</strong><br />
            Que souhaitez-vous découvrir aujourd'hui&nbsp;?
          </p>

          <div className="orient-list fade-stagger">
            {opts.map((o) =>
            <button key={o.id} className="orient-btn" onClick={() => onPick(o.id)}>
                <span className="left">
                  <span className="icon">{o.icon}</span>
                  {o.label}
                </span>
                <span className="arrow"><Icon.arrow /></span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>);

}

/* ---------- Sidebar (inner pages) ---------- */
function Sidebar({ current, onNav }) {
  const item = (id, icon, label, ext) =>
  <button
    className={`sb-link ${current === id ? 'active' : ''}`}
    onClick={() => onNav(id)}
    key={id}>
    
      {icon} <span className="lbl">{label}</span>
      {ext && <span className="ext"><Icon.external /></span>}
    </button>;


  return (
    <aside className="sidebar" style={{ fontFamily: "\"Plus Jakarta Sans\"", backgroundColor: "rgb(193, 222, 179)" }}>
      <div className="sb-profile">
        <div className="avatar" />
        <div>
          <div className="name">Chrino DIPO</div>
          <div className="role">Alternant méthodes industrielles <Icon.cog /></div>
        </div>
      </div>

      <div className="sb-group">
        {item('about', <Icon.compass />, 'À propos de moi')}
      </div>

      <div className="sb-group">
        <div className="sb-group-label">Travail <span className="dot"></span></div>
        {item('parcours', <Icon.cap />, 'Mon parcours')}
        {item('experiences', <Icon.briefcase />, 'Expériences')}
        {item('skills', <Icon.chart />, 'Compétences')}
        {item('projects', <Icon.rocket />, 'Projets')}
        {item('certifications', <Icon.award />, 'Certifications')}
      </div>

      <div className="sb-group">
        <div className="sb-group-label">Me joindre <span className="dot"></span></div>
        {item('contact', <Icon.mail />, 'Me contacter')}
      </div>

      <div className="sb-group">
        <div className="sb-group-label">Réseaux <span className="dot"></span></div>
        <a className="sb-link" href="https://www.linkedin.com/in/dipo-chrino-recherche-alternance" target="_blank" rel="noreferrer">
          <Icon.linkedin /> <span className="lbl">LinkedIn</span>
          <span className="ext"><Icon.external /></span>
        </a>
        {item('cv', <Icon.download />, 'Mon CV')}
      </div>

      <div style={{ marginTop: 'auto', padding: '12px', color: 'var(--muted)', fontSize: 12, lineHeight: 1.5 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Icon.pin /> Nantes · France
        </div>
        <div style={{ marginTop: 4, fontSize: 11.5 }}>© 2026 — Chrino DIPO</div>
      </div>
    </aside>);

}

/* ---------- Inner Layout (sidebar + page) ---------- */
function InnerLayout({ page, onNav, onHome }) {
  const Pages = {
    about: AboutPage,
    parcours: ParcoursPage,
    experiences: ExperiencesPage,
    skills: SkillsPage,
    certifications: CertificationsPage,
    projects: ProjectsPage,
    contact: ContactPage,
    carte: CarteCompetencesPage,
    cv: CVPage,
  };
  const Current = Pages[page] || AboutPage;

  return (
    <div className="app">
      <Sidebar current={page} onNav={onNav} />
      <main className="main" style={{ backgroundColor: "rgb(246, 246, 246)" }}>
        <button className="back-btn" onClick={onHome} title="Retour à l'accueil">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          Accueil
        </button>
        <Current onNav={onNav} />
      </main>
    </div>);

}

/* ---------- Root App ---------- */
function App() {
  const initial = typeof window !== 'undefined' && window.location.hash.replace('#', '') || 'welcome';
  const [route, setRoute] = useState(initial);

  useEffect(() => {
    const apply = () => {
      const h = window.location.hash.replace('#', '') || 'welcome';
      setRoute(h);
    };
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  const nav = useCallback((to) => {
    window.location.hash = to;
    setRoute(to);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  if (route === 'welcome') {
    return <WelcomeCard onContinue={() => nav('orientation')} />;
  }
  if (route === 'orientation') {
    return <OrientationCard onPick={nav} />;
  }
  if (route === 'curious') {
    return (
      <React.Fragment>
        <button className="back-btn" onClick={() => nav('orientation')}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          Retour
        </button>
        <CuriousPage onNav={nav} />
      </React.Fragment>);

  }

  const valid = ['about', 'parcours', 'experiences', 'skills', 'projects', 'certifications', 'contact', 'cv', 'carte'];
  const page = valid.includes(route) ? route : 'about';
  return <InnerLayout page={page} onNav={nav} onHome={() => nav('welcome')} />;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);