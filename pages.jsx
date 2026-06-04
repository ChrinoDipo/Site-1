/* ===========================================================
   Content pages — Parcours, About, Experiences, Skills,
   Certifications, Projects, Contact, Curious
   =========================================================== */

const { useEffect } = React;

/* ---------- About Me ---------- */
function AboutPage() {
  return (
    <div className="main-wrap fade-in">
      <h1 className="page-h1">
        Bienvenue dans mon <span className="accent">univers professionnel</span>
      </h1>
      <p className="page-sub">
        Sans détour. Sans fioriture. Juste qui je suis, ce que je construis et ce qui m'anime.
      </p>

      <div className="about-grid">
        <div className="about-photo" aria-label="Portrait Chrino DIPO"></div>

        <div className="about-body">
          <p>
            Je suis <strong>Chrino DIPO</strong>, étudiant en <strong>BUT QLIO</strong> à l'IUT de Nantes
            — parcours Management de la Production.
          </p>
          <p>
            Je recherche une <strong>alternance en Méthodes Industrielles</strong>. Ce qui m'anime&nbsp;:
            comprendre comment une organisation fonctionne, puis trouver des solutions concrètes pour
            la rendre plus claire, plus fluide et plus performante.
          </p>
          <p>
            Curieux et rigoureux, j'aime autant le <strong>terrain</strong> que l'analyse. Mon énergie,
            je la puise aussi en dehors&nbsp;: le football m'a appris le collectif et la discipline,
            le théâtre la prise de parole et la confiance.
          </p>

          <div className="about-values">
            <span className="chip green">Rigueur</span>
            <span className="chip green">Esprit d'analyse</span>
            <span className="chip green">Travail d'équipe</span>
            <span className="chip green">Adaptabilité</span>
            <span className="chip green">Force de proposition</span>
          </div>

          <p style={{ marginTop: 18, fontStyle: 'italic', color: 'var(--muted)', fontSize: 14.5 }}>
            « Des qualités forgées sur le terrain et la scène — utilisées chaque jour dans mes projets. »
          </p>
        </div>
      </div>

      {/* ---- Centres d'intérêt ---- */}
      <section className="interests-section">
        <div className="skills-divider" style={{ marginBottom: 28 }}>
          <span className="skills-tag green"><Icon.sparkle /> Centres d'intérêt</span>
          <span className="skills-tag-sub">Ce qui me façonne hors du bureau</span>
          <span className="skills-rule"></span>
        </div>

        <div className="interest-cards fade-stagger">
          <article className="interest-card">
            <div className="interest-photo" style={{ backgroundImage: "url('assets/football.png')" }}>
              <span className="interest-chip"><Icon.ball /> Sport collectif</span>
            </div>
            <div className="interest-content">
              <h3>Football</h3>
              <p>
                Plus de <strong>10 années de pratique en club</strong>, au <strong>niveau régional</strong>.
              </p>
              <p>
                Le football m'a forgé&nbsp;: <strong>esprit collectif</strong>, discipline,
                gestion de la pression et persévérance.
              </p>
              <p className="interest-link">
                Des qualités que je retrouve aujourd'hui dans mes projets universitaires et professionnels.
              </p>
              <div className="skill-list" style={{ marginTop: 14 }}>
                <span className="chip green">Esprit collectif</span>
                <span className="chip green">Discipline</span>
                <span className="chip green">Gestion de la pression</span>
                <span className="chip green">Persévérance</span>
              </div>
            </div>
          </article>

          <article className="interest-card">
            <div className="interest-photo" style={{ backgroundImage: "url('assets/theatre.png')" }}>
              <span className="interest-chip"><Icon.mic /> Scène</span>
            </div>
            <div className="interest-content">
              <h3>Théâtre</h3>
              <p>
                Pratique du théâtre au sein d'une <strong>troupe locale</strong>.
              </p>
              <p>
                Une école d'<strong>expression orale</strong>&nbsp;: aisance à l'oral, confiance en soi,
                créativité et sens de la communication.
              </p>
              <p className="interest-link">
                Des compétences essentielles pour travailler en équipe et présenter mes projets professionnels.
              </p>
              <div className="skill-list" style={{ marginTop: 14 }}>
                <span className="chip green">Expression orale</span>
                <span className="chip green">Aisance à l'oral</span>
                <span className="chip green">Confiance en soi</span>
                <span className="chip green">Créativité</span>
                <span className="chip green">Communication</span>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>);

}

/* ---------- Parcours ---------- */
function ParcoursPage() {
  const steps = [
  {
    year: '2024 — 2027',
    title: 'BUT QLIO · Management de la Production',
    sub: 'IUT de Nantes',
    icon: <Icon.cap />,
    detail: 'Formation universitaire en Qualité, Logistique Industrielle et Organisation. Parcours orienté pilotage de la performance industrielle.',
    chips: ['Qualité', 'Logistique', 'Amélioration continue', 'Gestion de production', 'Gestion de projet'],
    links: [
    { label: 'Découvrir la formation', href: 'https://iutnantes.univ-nantes.fr/fr/formations/but-qlio', icon: <Icon.external /> },
    { label: 'Plaquette QLIO', href: 'https://iutnantes.univ-nantes.fr/medias/fichier/but-qlio_1775226754563', icon: <Icon.download /> }]

  },
  {
    year: '2021 — 2024',
    title: 'Baccalauréat STI2D',
    sub: 'Lycée Livet · Nantes',
    icon: <Icon.layers />,
    detail: 'Bac Sciences et Technologies de l\'Industrie et du Développement Durable. Premières bases en ingénierie, systèmes et matériaux.',
    chips: ['Systèmes', 'Énergie', 'Matériaux']
  }];


  return (
    <div className="main-wrap fade-in">
      <h1 className="page-h1">Mon <span className="accent">parcours</span></h1>
      <p className="page-sub">Trois ans d'études, une trajectoire claire&nbsp;: comprendre, structurer et améliorer la production.</p>

      <div className="timeline fade-stagger">
        {steps.map((s, i) =>
        <div className="tl-row" key={i}>
            <div className="iconwrap">{s.icon}</div>
            <div className="tl-content">
              <div className="eyebrow" style={{ color: 'var(--green)' }}>{s.year}</div>
              <div className="tl-title">{s.title}</div>
              <div className="tl-meta">{s.sub}</div>
              <div className="tl-detail">{s.detail}</div>
              <div className="tl-chips">
                {s.chips.map((c, j) => <span key={j} className="chip green">{c}</span>)}
              </div>
              {s.links &&
            <div className="tl-links">
                  {s.links.map((l, j) =>
              <a key={j} className="link-btn" href={l.href} target="_blank" rel="noreferrer">
                      {l.icon} {l.label}
                    </a>
              )}
                </div>
            }
            </div>
          </div>
        )}
      </div>
    </div>);

}

/* ---------- Expériences ---------- */
function ExperiencesPage() {
  return (
    <div className="main-wrap fade-in">
      <h1 className="page-h1">Expériences <span className="accent">professionnelles</span></h1>
      <p className="page-sub">Du terrain à la documentation qualité — les missions qui ont structuré ma pratique.</p>

      <div className="fade-stagger">
        {/* MCI SAS */}
        <div className="exp-card">
          <div className="exp-head">
            <div className="left">
              <h3>MCI SAS</h3>
              <div className="role">Stagiaire Qualité</div>
              <div className="period">Janvier 2026 — Mars 2026 · Nantes</div>
            </div>
            <div className="badge">Qualité · Documentation</div>
          </div>

          <div className="exp-context">
            <span className="label">Contexte</span>
            Intégré au service Qualité d'une PME industrielle, j'ai constaté une documentation
            dispersée, hétérogène et difficile d'accès pour les équipes terrain. L'enjeu&nbsp;:
            structurer l'information qualité pour la rendre fiable, partagée et exploitable au quotidien.
          </div>

          <div className="exp-mission">
            <span className="label">Mission</span>
            Concevoir et déployer un <strong>système de gestion documentaire</strong> centralisé,
            standardiser les documents qualité et construire une <strong>boîte à outils</strong>
            accessible à toute l'organisation.
          </div>

          <div className="exp-cols">
            <div className="exp-col">
              <h4>Démarche &amp; réalisations</h4>
              <ul>
                <li>Cartographie des besoins documentaires auprès des équipes terrain</li>
                <li>Architecture d'une <strong>arborescence SharePoint</strong> claire et versionnée</li>
                <li>Standardisation des modèles (procédures, modes opératoires, enregistrements)</li>
                <li>Création de documents techniques harmonisés et conformes ISO 9001</li>
                <li>Construction d'une boîte à outils qualité partagée</li>
                <li>Préparation de la communication et de la conduite du changement</li>
              </ul>
            </div>
            <div className="exp-col">
              <h4>Méthodes &amp; outils</h4>
              <div className="tl-chips" style={{ marginTop: 0 }}>
                <span className="chip green">ISO 9001</span>
                <span className="chip green">SharePoint</span>
                <span className="chip green">GED</span>
                <span className="chip green">Standardisation</span>
                <span className="chip green">QQOQCP</span>
                <span className="chip green">PDCA</span>
                <span className="chip green">5S documentaire</span>
                <span className="chip green">Audit interne</span>
              </div>
              <h4 style={{ marginTop: 18 }}>Compétences développées</h4>
              <div className="tl-chips" style={{ marginTop: 0 }}>
                <span className="chip">Rigueur qualité</span>
                <span className="chip">Conduite du changement</span>
                <span className="chip">Autonomie</span>
                <span className="chip">Communication</span>
              </div>
            </div>
          </div>

          <div className="exp-result">
            <Icon.check />
            <div className="text">
              <strong>Résultats&nbsp;:</strong> documentation centralisée et fiabilisée sur SharePoint,
              recherche d'information accélérée, modèles standardisés adoptés par les équipes —
              <strong> une base solide pour la démarche d'amélioration continue.</strong>
            </div>
          </div>
        </div>

        {/* TerreAzur */}
        <div className="exp-card">
          <div className="exp-head">
            <div className="left">
              <h3>TerreAzur</h3>
              <div className="role">Préparateur de commandes</div>
              <div className="period">Avril 2025 — Juillet 2025</div>
            </div>
            <div className="badge">Logistique · Flux tendus</div>
          </div>

          <div className="exp-mission">
            <span className="label">Mission</span>
            Préparation et contrôle qualité de commandes en environnement agroalimentaire frais,
            sous contraintes de flux tendus.
          </div>

          <div className="exp-cols">
            <div className="exp-col">
              <h4>Missions</h4>
              <ul>
                <li>Préparation de commandes</li>
                <li>Contrôle qualité produits frais</li>
                <li>Gestion de stock</li>
                <li>Conditionnement et expédition</li>
              </ul>
            </div>
            <div className="exp-col">
              <h4>Compétences développées</h4>
              <div className="tl-chips" style={{ marginTop: 0 }}>
                <span className="chip green">Rigueur</span>
                <span className="chip green">Réactivité</span>
                <span className="chip green">Flux tendus</span>
                <span className="chip green">Travail en équipe</span>
                <span className="chip green">Cadence soutenue</span>
              </div>
            </div>
          </div>

          <div className="exp-result">
            <Icon.zap />
            <div className="text">
              <strong>Acquis&nbsp;:</strong> rythme industriel, sens du contrôle et culture de la cadence.
            </div>
          </div>
        </div>
      </div>
    </div>);

}

/* ---------- Compétences ---------- */
function SkillsPage({ onNav }) {
  const hard = [
  { icon: <Icon.shield />, title: 'Qualité', items: ['ISO 9001', 'Gestion documentaire', 'Audit qualité', 'Standardisation', 'Non-conformités'] },
  { icon: <Icon.zap />, title: 'Lean & amélioration continue', items: ['PDCA', 'Ishikawa', '5 Pourquoi', 'QQOQCP', '5M', 'Kaizen'] },
  { icon: <Icon.factory />, title: 'Production', items: ['Gestion de production', 'Ordonnancement', 'Gestion des stocks', 'Flux physiques', 'Flux d\'information'] },
  { icon: <Icon.target />, title: 'Gestion de projet', items: ['Gantt', 'Analyse de risques', 'Pilotage de projet'] },
  { icon: <Icon.cog />, title: 'Outils numériques', items: ['Excel', 'Power BI', 'Access', 'SharePoint', 'FlexSim', 'Google Workspace'] }];

  const soft = [
  'Travail d\'équipe', 'Communication', 'Autonomie', 'Esprit d\'analyse', 'Rigueur',
  'Adaptabilité', 'Force de proposition', 'Sens de l\'organisation', 'Esprit critique'];


  return (
    <div className="main-wrap fade-in">
      <h1 className="page-h1">Mes <span className="accent">compétences</span></h1>
      <p className="page-sub">Deux familles complémentaires&nbsp;: le savoir-faire technique et le savoir-être qui le met en mouvement.</p>

      {/* HARD SKILLS */}
      <div className="skills-section fade-in-up">
        <div className="skills-divider">
          <span className="skills-tag green"><Icon.cog /> Compétences techniques</span>
          <span className="skills-tag-sub">Hard skills</span>
          <span className="skills-rule"></span>
        </div>
        <div className="skill-grid fade-stagger">
          {hard.map((g, i) =>
          <div className="skill-card" key={i}>
              <div className="skill-icon">{g.icon}</div>
              <h3>{g.title}</h3>
              <div className="skill-list">
                {g.items.map((it, j) => <span key={j} className="chip green">{it}</span>)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SOFT SKILLS */}
      <div className="skills-section soft fade-in-up" style={{ marginTop: 48 }}>
        <div className="skills-divider">
          <span className="skills-tag sage"><Icon.sparkle /> Compétences comportementales</span>
          <span className="skills-tag-sub">Soft skills</span>
          <span className="skills-rule"></span>
        </div>
        <div className="soft-flow fade-stagger">
          {soft.map((s, i) =>
          <span key={i} className="soft-pill"><Icon.check /> {s}</span>
          )}
        </div>
      </div>

      {/* FICHE DE COMPÉTENCES */}
      <div className="skills-cta fade-in-up">
        <div className="skills-cta-text">
          <h3>Ma carte de compétences</h3>
          <p>Une vue d'ensemble complète et illustrée de mon savoir-faire QLIO — Organisation, Logistique, Qualité, technique et transverse.</p>
        </div>
        <button className="skills-cta-btn" onClick={() => onNav('carte')}>
          <Icon.eye /> Voir ma fiche de compétences
        </button>
      </div>
    </div>);

}

/* ---------- Certifications ---------- */
function CertificationsPage() {
  const items = [
  { year: '2026', title: 'Lean Six Sigma — Green Belt', desc: 'Pilotage d\'un projet d\'amélioration mesurable avec méthodologie DMAIC et outils statistiques.', badge: 'green', label: 'GB', file: 'assets/certif-green-belt.pdf' },
  { year: '2026', title: 'Certification INRS', desc: 'Prévention des risques professionnels — sensibilisation, évaluation et culture sécurité.', badge: 'inrs', label: 'INRS', file: 'assets/certif-inrs.pdf' },
  { year: '2025', title: 'Lean Six Sigma — Yellow Belt', desc: 'Fondamentaux Lean, identification du gaspillage et résolution structurée de problèmes.', badge: 'yellow', label: 'YB', file: 'assets/certif-yellow-belt.pdf' }];


  return (
    <div className="main-wrap fade-in">
      <h1 className="page-h1">Mes <span className="accent">certifications</span></h1>
      <p className="page-sub">Des cadres reconnus pour structurer la démarche d'amélioration et de prévention.</p>

      <div className="fade-stagger" style={{ maxWidth: 760, margin: '0 auto' }}>
        {items.map((c, i) =>
        <div className="cert-row" key={i}>
            <div className="cert-year">{c.year}</div>
            <div className="cert-body">
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <a className="cert-dl" href={c.file} download>
                <Icon.download /> Télécharger
              </a>
            </div>
            <div className={`cert-badge ${c.badge}`}>{c.label}</div>
          </div>
        )}
      </div>
    </div>);

}

/* ---------- Projects ---------- */
function ProjectsPage() {
  const projects = [
  {
    title: 'Gestion documentaire MCI SAS',
    meta: 'Qualité · Stage 2026',
    cover: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=1200&q=80',
    tag: 'Étude de cas',
    context: 'Au sein du service Qualité de MCI SAS, la documentation était dispersée entre plusieurs supports, sans version de référence ni accès centralisé pour les équipes terrain.',
    problem: 'Comment fiabiliser et centraliser l\'information qualité pour la rendre accessible, à jour et exploitable par tous au quotidien ?',
    objectives: [
    'Centraliser la documentation sur un espace unique',
    'Standardiser les modèles de documents qualité',
    'Construire une boîte à outils qualité partagée'],

    difficulties: ['Multiplicité des documents', 'Informations dispersées', 'Manque d\'harmonisation documentaire', 'Validation des supports'],
    solutions: ['Création d\'une gestion documentaire structurée', 'Standardisation des documents', 'Mise en place d\'une boîte à outils qualité', 'Centralisation des documents'],
    methods: ['Analyse des besoins', 'Arborescence SharePoint', 'Standardisation', 'QQOQCP', 'PDCA', 'ISO 9001'],
    results: 'Meilleure accessibilité documentaire, gain de temps au quotidien et communication interne nettement améliorée.',
    skills: ['Gestion documentaire', 'SharePoint', 'Standardisation', 'Communication']
  },
  {
    title: 'EPI connectés pour le hall QLIO',
    meta: 'Prévention des risques · Projet QLIO',
    cover: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=80',
    tag: 'Gestion de projet',
    context: 'Projet de prévention des risques mené dans le hall QLIO, espace regroupant des activités de production et de logistique utilisées par les étudiants.',
    problem: 'Comment intégrer des équipements de protection individuelle connectés pour améliorer la sécurité des utilisateurs du hall ?',
    objectives: [
    'Étudier l\'intégration d\'EPI connectés',
    'Améliorer la sécurité des activités de production et logistiques',
    'Évaluer la faisabilité technique, budgétaire et réglementaire'],

    difficulties: ['Identification des risques', 'Définition des besoins', 'Contraintes budgétaires', 'Contraintes réglementaires', 'Protection des données'],
    methods: ['Analyse des besoins', 'Cahier des charges', 'Benchmark', 'Matrice RASCI', 'Gestion de projet', 'Gantt'],
    results: 'Étude de faisabilité structurée des EPI connectés, cadrage des besoins et des contraintes, et recommandations pour sécuriser les activités du hall.',
    skills: ['Gestion de projet', 'Analyse des risques', 'QHSE', 'Travail d\'équipe', 'Organisation']
  }];


  return (
    <div className="main-wrap fade-in">
      <h1 className="page-h1">Projets &amp; <span className="accent">études de cas</span></h1>
      <p className="page-sub">Là où la théorie devient terrain — deux projets concrets, détaillés du contexte aux résultats.</p>

      <div className="fade-stagger">
        {projects.map((p, i) =>
        <article className="proj-detail" key={i}>
            <div className="proj-detail-cover">
              <img src={p.cover} alt={p.title} loading="lazy" />
              <div className="proj-detail-overlay">
                <div className="pic-badge">{p.tag}</div>
                <h3>{p.title}</h3>
                <div className="proj-detail-meta">{p.meta}</div>
              </div>
            </div>

            <div className="proj-detail-body">
              <div className="proj-block">
                <h4>Contexte</h4>
                <p>{p.context}</p>
              </div>

              <div className="proj-block problem">
                <h4>Problématique</h4>
                <p>{p.problem}</p>
              </div>

              <div className="proj-block">
                <h4>Objectifs</h4>
                <ul className="proj-ul">
                  {p.objectives.map((o, j) => <li key={j}>{o}</li>)}
                </ul>
              </div>

              <div className="proj-two">
                <div className="proj-block">
                  <h4>Difficultés rencontrées</h4>
                  <div className="proj-skills">
                    {p.difficulties.map((d, j) => <span key={j} className="chip">{d}</span>)}
                  </div>
                </div>
                <div className="proj-block">
                  <h4>Méthodes &amp; outils</h4>
                  <div className="proj-skills">
                    {p.methods.map((m, j) => <span key={j} className="chip green">{m}</span>)}
                  </div>
                </div>
              </div>

              {p.solutions &&
            <div className="proj-block solutions">
                  <h4>Solutions apportées</h4>
                  <ul className="proj-ul">
                    {p.solutions.map((s, j) => <li key={j}>{s}</li>)}
                  </ul>
                </div>
            }

              <div className="exp-result">
                <Icon.check />
                <div className="text"><strong>Résultats&nbsp;:</strong> {p.results}</div>
              </div>

              <div className="proj-block" style={{ marginTop: 4 }}>
                <h4>Compétences développées</h4>
                <div className="proj-skills">
                  {p.skills.map((s, j) => <span key={j} className="chip sage">{s}</span>)}
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>);

}

/* ---------- CV Page ---------- */
function CVPage({ onNav }) {
  return (
    <div className="cvp fade-in">
      <div className="cvp-toolbar">
        <button className="cvp-btn" onClick={() => window.print()}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>
          Imprimer / Enregistrer en PDF
        </button>
        <span className="cvp-hint">Format A4 · Cmd/Ctrl+P</span>
      </div>

      <div className="cvp-sheet">
        {/* LEFT */}
        <aside className="cvp-left">
          <img className="cvp-photo" src="assets/chrino.png" alt="Chrino DIPO" />
          <div className="cvp-left-inner">

            <div className="cvp-block">
              <h2 className="cvp-h">Contact</h2>
              <div className="cvp-line"><Icon.mail /><a href="mailto:chrinodipo@gmail.com">chrinodipo@gmail.com</a></div>
              <div className="cvp-line"><Icon.phone /><span>07 49 21 38 16</span></div>
              <div className="cvp-line"><Icon.pin /><span>Nantes, France</span></div>
              <div className="cvp-line"><Icon.linkedin /><a href="https://www.linkedin.com/in/dipo-chrino-recherche-alternance" target="_blank" rel="noreferrer">linkedin.com/in/dipo-chrino-ra</a></div>
            </div>

            <div className="cvp-block">
              <h2 className="cvp-h">Compétences</h2>
              {[
              { cat: 'Qualité', tags: ['ISO 9001', 'Audit qualité', 'Non-conformités', 'GED'] },
              { cat: 'Lean & AC', tags: ['PDCA', 'Ishikawa', '5 Pourquoi', 'QQOQCP', 'Kaizen'] },
              { cat: 'Production & Logistique', tags: ['Ordonnancement', 'Gestion des stocks', 'Flux'] },
              { cat: 'Gestion de projet', tags: ['Gantt', 'Analyse de risques', 'RASCI'] },
              { cat: 'Outils', tags: ['Excel', 'Power BI', 'Access', 'SharePoint', 'FlexSim'] }].
              map((g, i) =>
              <div key={i} className="cvp-skill-cat">
                  <div className="cvp-cat">{g.cat}</div>
                  <div className="cvp-tags">{g.tags.map((t, j) => <span key={j} className="cvp-tag">{t}</span>)}</div>
                </div>
              )}
            </div>

            <div className="cvp-block">
              <h2 className="cvp-h">Savoir-être</h2>
              <div className="cvp-soft">Travail d'équipe · Communication · Autonomie · Esprit d'analyse · Rigueur · Adaptabilité · Force de proposition · Organisation · Esprit critique</div>
            </div>

            <div className="cvp-block">
              <h2 className="cvp-h">Langues</h2>
              {[['Français — natif', 5], ['Anglais', 3], ['Espagnol', 2]].map(([l, n], i) =>
              <div key={i} className="cvp-lang">
                  <span>{l}</span>
                  <span className="cvp-dots">{[...Array(5)].map((_, j) => <i key={j} className={`cvp-dot${j < n ? ' on' : ''}`}></i>)}</span>
                </div>
              )}
            </div>

            <div className="cvp-block">
              <h2 className="cvp-h">Certifications</h2>
              {['Lean Six Sigma — Green Belt · 2026', 'Certification INRS · 2026', 'Lean Six Sigma — Yellow Belt · 2025'].map((c, i) =>
              <div key={i} className="cvp-cert"><Icon.check /><span dangerouslySetInnerHTML={{ __html: c.replace(' · ', '&nbsp;<b>·</b>&nbsp;') }} /></div>
              )}
            </div>

            <div className="cvp-block">
              <h2 className="cvp-h">Centres d'intérêt</h2>
              <div className="cvp-interest"><Icon.ball /> Football — 10 ans, niveau régional</div>
              <div className="cvp-interest"><Icon.mic /> Théâtre — troupe locale</div>
            </div>

          </div>
        </aside>

        {/* RIGHT */}
        <main className="cvp-right">
          <h1 className="cvp-name">Chrino DIPO</h1>
          <div className="cvp-role">Alternant Méthodes Industrielles</div>

          <p className="cvp-profile">
            Étudiant en <strong>BUT QLIO</strong> à l'IUT de Nantes, à la recherche d'une <strong>alternance
            en Méthodes Industrielles</strong>. Passionné par l'<strong>amélioration continue</strong>, la
            <strong> qualité</strong> et l'organisation de la production, j'allie rigueur, esprit d'analyse
            et expérience terrain pour rendre les organisations plus performantes.
          </p>

          <section className="cvp-section">
            <h2 className="cvp-rh"><Icon.briefcase /> Expériences professionnelles</h2>
            <div className="cvp-xp">
              <div className="cvp-xtop"><span className="cvp-xtitle">Stagiaire Qualité</span><span className="cvp-xdate">Jan — Mars 2026</span></div>
              <div className="cvp-xorg">MCI SAS · Nantes</div>
              <ul className="cvp-xdesc">
                <li>Mise en place d'une gestion documentaire structurée et centralisée sur SharePoint</li>
                <li>Standardisation des documents qualité (procédures, modes opératoires, enregistrements)</li>
                <li>Création d'une boîte à outils qualité partagée à toute l'organisation</li>
                <li>Résultats : meilleure accessibilité documentaire, gain de temps et communication interne renforcée</li>
              </ul>
            </div>
            <div className="cvp-xp">
              <div className="cvp-xtop"><span className="cvp-xtitle">Préparateur de commandes</span><span className="cvp-xdate">Avr — Juil 2025</span></div>
              <div className="cvp-xorg">TerreAzur · Agroalimentaire frais</div>
              <ul className="cvp-xdesc">
                <li>Préparation et contrôle qualité de commandes en flux tendus</li>
                <li>Gestion de stock, conditionnement et expédition de produits frais</li>
                <li>Acquis : rythme industriel, rigueur et culture de la cadence</li>
              </ul>
            </div>
          </section>

          <section className="cvp-section">
            <h2 className="cvp-rh"><Icon.cap /> Formation</h2>
            <div className="cvp-xp">
              <div className="cvp-xtop"><span className="cvp-xtitle">BUT QLIO — Management de la Production</span><span className="cvp-xdate">2024 — 2027</span></div>
              <div className="cvp-xorg">IUT de Nantes</div>
              <ul className="cvp-xdesc"><li>Qualité, Logistique Industrielle et Organisation · pilotage de la performance</li></ul>
            </div>
            <div className="cvp-xp">
              <div className="cvp-xtop"><span className="cvp-xtitle">Baccalauréat STI2D</span><span className="cvp-xdate">2021 — 2024</span></div>
              <div className="cvp-xorg">Lycée Livet · Nantes</div>
              <ul className="cvp-xdesc"><li>Sciences et Technologies de l'Industrie et du Développement Durable</li></ul>
            </div>
          </section>

          <section className="cvp-section">
            <h2 className="cvp-rh"><Icon.layers /> Projets marquants</h2>
            <div className="cvp-xp">
              <div className="cvp-xtop"><span className="cvp-xtitle">Gestion documentaire — MCI SAS</span></div>
              <ul className="cvp-xdesc"><li>Structuration, standardisation et centralisation de la documentation qualité</li></ul>
            </div>
            <div className="cvp-xp">
              <div className="cvp-xtop"><span className="cvp-xtitle">EPI connectés — Hall QLIO</span></div>
              <ul className="cvp-xdesc"><li>Étude de prévention des risques : faisabilité d'équipements de protection connectés</li></ul>
            </div>
          </section>
        </main>
      </div>
    </div>);

}

/* ---------- Contact ---------- */
function ContactPage({ onNav }) {
  const [status, setStatus] = React.useState('idle'); // idle | sending | ok | error

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const form = e.target;
    const data = new FormData(form);
    try {
      const res = await fetch('https://formsubmit.co/ajax/chrinodipo@gmail.com', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data,
      });
      const json = await res.json();
      if (json.success === 'true' || json.success === true) {
        setStatus('ok');
        form.reset();
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (err) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div className="main-wrap fade-in">
      <h1 className="page-h1">Construisons <span className="accent">quelque chose</span></h1>
      <p className="page-sub">Une alternance, un projet, une discussion sur les méthodes industrielles — je suis à l'écoute.</p>

      <div className="contact-grid fade-stagger">
        <div className="contact-info">
          <a href="mailto:chrinodipo@gmail.com" className="contact-card">
            <div className="icon"><Icon.mail /></div>
            <div>
              <div className="label">Email</div>
              <div className="val">chrinodipo@gmail.com</div>
            </div>
          </a>
          <a href="tel:+33749213816" className="contact-card">
            <div className="icon"><Icon.phone /></div>
            <div>
              <div className="label">Téléphone</div>
              <div className="val">07 49 21 38 16</div>
            </div>
          </a>
          <a href="https://www.linkedin.com/in/dipo-chrino-recherche-alternance" target="_blank" rel="noreferrer" className="contact-card">
            <div className="icon"><Icon.linkedin /></div>
            <div>
              <div className="label">LinkedIn</div>
              <div className="val">Chrino DIPO</div>
            </div>
          </a>
          <button onClick={() => onNav('cv')} className="contact-card" style={{ background: 'none', border: '1px solid var(--line)', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' }}>
            <div className="icon"><Icon.download /></div>
            <div>
              <div className="label">Curriculum</div>
              <div className="val">Voir / télécharger mon CV</div>
            </div>
          </button>
          <div className="contact-card" style={{ cursor: 'default' }}>
            <div className="icon"><Icon.pin /></div>
            <div>
              <div className="label">Localisation</div>
              <div className="val">Nantes, France</div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <input type="hidden" name="_captcha" value="false"/>
          <input type="hidden" name="_subject" value="Nouveau message depuis le portfolio — Chrino DIPO"/>
          <input type="hidden" name="_template" value="table"/>
          <div className="field">
            <label>Nom</label>
            <input type="text" name="name" placeholder="Votre nom" required/>
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" name="email" placeholder="vous@entreprise.com" required/>
          </div>
          <div className="field">
            <label>Entreprise</label>
            <input type="text" name="company" placeholder="Nom de votre structure"/>
          </div>
          <div className="field">
            <label>Message</label>
            <textarea name="message" placeholder="Le contexte, le projet, l'opportunité..." rows="4" required></textarea>
          </div>
          <button type="submit" className="submit-btn" disabled={status === 'sending'}>
            {status === 'idle'    && <React.Fragment>Envoyer <Icon.arrow/></React.Fragment>}
            {status === 'sending' && 'Envoi en cours…'}
            {status === 'ok'      && <React.Fragment><Icon.check/> Message envoyé !</React.Fragment>}
            {status === 'error'   && 'Erreur — réessayez'}
          </button>
          {status === 'ok' && (
            <p style={{ marginTop: 10, fontSize: 13, color: 'var(--green)', fontWeight: 600 }}>
              ✓ Votre message a bien été envoyé à chrinodipo@gmail.com
            </p>
          )}
          {status === 'error' && (
            <p style={{ marginTop: 10, fontSize: 13, color: '#C0392B', fontWeight: 600 }}>
              Une erreur s'est produite. Contactez-moi directement par email.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

/* ---------- Curious bonus ---------- */
function CuriousPage({ onNav }) {
  return (
    <div className="curious-stage">
      <div className="halo-wrap fade-in-up">
        <div className="glass-card curious-card">
          <h1 className="curious-title">
            Puisque vous êtes <span className="accent">arrivé jusqu'ici…</span>
          </h1>
          <p className="curious-text">
            Autant découvrir ce qui me passionne vraiment&nbsp;: l'industrie qui tourne juste,
            les processus qui respirent, la qualité qui se ressent.
          </p>

          <div className="curious-pillars">
            <div className="curious-pillar"><Icon.factory /> Industrie</div>
            <div className="curious-pillar"><Icon.zap /> Amélioration continue</div>
            <div className="curious-pillar"><Icon.shield /> Qualité</div>
            <div className="curious-pillar"><Icon.cog /> Méthodes industrielles</div>
          </div>

          <div className="curious-grid">
            <button className="orient-btn" onClick={() => onNav('experiences')}>
              <span className="left"><span className="icon"><Icon.factory /></span> Mes expériences</span>
              <span className="arrow"><Icon.arrow /></span>
            </button>
            <button className="orient-btn" onClick={() => onNav('skills')}>
              <span className="left"><span className="icon"><Icon.chart /></span> Mes compétences</span>
              <span className="arrow"><Icon.arrow /></span>
            </button>
            <button className="orient-btn" onClick={() => onNav('parcours')}>
              <span className="left"><span className="icon"><Icon.cap /></span> Mon parcours</span>
              <span className="arrow"><Icon.arrow /></span>
            </button>
            <button className="orient-btn" onClick={() => onNav('contact')}>
              <span className="left"><span className="icon"><Icon.mail /></span> Me contacter</span>
              <span className="arrow"><Icon.arrow /></span>
            </button>
          </div>
        </div>
      </div>
    </div>);

}

/* ---------- Carte de Compétences ---------- */
function CarteCompetencesPage({ onNav }) {
  const { useState, useEffect, useRef } = React;
  const [lightbox, setLightbox] = useState(false);
  const [zoom, setZoom] = useState(1);
  const lightboxRef = useRef(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === '+' || e.key === '=') setZoom(z => Math.min(3, z + 0.25));
      if (e.key === '-') setZoom(z => Math.max(1, z - 0.25));
      if (e.key === '0') setZoom(1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  const printCard = () => {
    document.body.classList.add('print-carte-only');
    window.print();
    setTimeout(() => document.body.classList.remove('print-carte-only'), 600);
  };

  const cardSrc = (typeof window !== 'undefined' && window.__resources && window.__resources.carteComp) || 'assets/carte-competences.png';

  return (
    <div className="ck2 fade-in">
      {/* HEADER */}
      <header className="ck2-header">
        <div className="ck2-eyebrow">
          <Icon.layers /> <span>Compétences QLIO</span>
        </div>
        <h1 className="ck2-title">
          Carte de compétences <span className="accent">QLIO</span>
        </h1>
        <p className="ck2-sub">
          Vue détaillée de mes compétences en qualité, logistique, organisation
          et amélioration continue.
        </p>

        <div className="ck2-actions">
          <button className="ck2-btn primary" onClick={printCard}>
            <Icon.download />
            <span>Télécharger en PDF</span>
          </button>
          <button className="ck2-btn ghost" onClick={() => onNav('skills')}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 18l-6-6 6-6"/>
            </svg>
            <span>Retour au portfolio</span>
          </button>
        </div>
      </header>

      {/* IMAGE BOARD */}
      <figure className="ck2-board">
        <button
          className="ck2-img-wrap"
          onClick={() => { setZoom(1); setLightbox(true); }}
          aria-label="Ouvrir la carte de compétences en plein écran"
          type="button"
        >
          <img
            src={cardSrc}
            alt="Carte de compétences de Chrino DIPO — vue d'ensemble des compétences en organisation, logistique, qualité, compétences techniques, transverses et personnelles, avec leur niveau de maîtrise."
            className="ck2-img"
            loading="eager"
            decoding="async"
          />
          <span className="ck2-zoom-hint">
            <Icon.eye /> Cliquer pour agrandir
          </span>
        </button>
        <figcaption className="ck2-caption">
          Légende&nbsp;: <span className="lg lg-acquis">●</span> Acquis
          &nbsp;·&nbsp;<span className="lg lg-maitrise">●</span> Maîtrisé
          &nbsp;·&nbsp;<span className="lg lg-cours">●</span> En cours d'acquisition
          &nbsp;·&nbsp;<span className="lg lg-todo">●</span> À travailler
        </figcaption>
      </figure>

      {/* LIGHTBOX */}
      {lightbox && (
        <div
          className="ck2-lightbox"
          ref={lightboxRef}
          onClick={(e) => { if (e.target === lightboxRef.current) setLightbox(false); }}
          role="dialog"
          aria-modal="true"
          aria-label="Carte de compétences agrandie"
        >
          <div className="ck2-lb-bar">
            <div className="ck2-lb-controls">
              <button onClick={() => setZoom(z => Math.max(1, z - 0.25))} aria-label="Dézoomer">−</button>
              <button onClick={() => setZoom(1)} aria-label="Réinitialiser le zoom">{Math.round(zoom * 100)}%</button>
              <button onClick={() => setZoom(z => Math.min(3, z + 0.25))} aria-label="Zoomer">+</button>
            </div>
            <button className="ck2-lb-close" onClick={() => setLightbox(false)} aria-label="Fermer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div className="ck2-lb-scroll">
            <img
              src={cardSrc}
              alt="Carte de compétences agrandie"
              className="ck2-lb-img"
              style={{ transform: `scale(${zoom})` }}
            />
          </div>
          <div className="ck2-lb-help">Échap pour fermer · + / − pour zoomer · 0 pour réinitialiser</div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, {
  AboutPage, ParcoursPage, ExperiencesPage, SkillsPage,
  CertificationsPage, ProjectsPage, ContactPage, CuriousPage, CVPage, CarteCompetencesPage
});