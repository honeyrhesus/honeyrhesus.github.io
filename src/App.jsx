import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Menu, X, Sparkles, Mail, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import Competences from './Competences.jsx';

const STUDIO = 'Cherry Tech & Design';

const nav = [
  ['Accueil', 'accueil'], ['À propos', 'apropos'], ['Compétences', 'competences'],
  ['Formation', 'formation'], ['Projets', 'projets'], ['Contact', 'contact']
];

const projects = [
  { id: 1, title: 'Campagne festive — Oasis Shop', type: 'Social media', image: '/projects/project-1.jpg', detail: 'Visuel promotionnel de saison autour d’une sélection de produits et de l’univers festif.' },
  { id: 2, title: 'Le point de vue de notre bonbone', type: 'Social media', image: '/projects/project-2.jpg', detail: 'Création de contenu de marque avec une approche ludique et centrée sur l’expérience.' },
  { id: 3, title: 'Eau si fraîche qu’elle s’envole', type: 'Publicité', image: '/projects/project-3.jpg', detail: 'Concept publicitaire et composition visuelle pour une marque d’eau.' },
  { id: 4, title: 'One Land — farine', type: 'Publicité', image: '/projects/project-4.jpg', detail: 'Mise en avant produit et communication autour de la farine tout usage.' },
  { id: 5, title: 'Mangoose Madagascar', type: 'Identité visuelle', image: '/projects/project-5.jpg', detail: 'Visuel de communication pour une marque de maroquinerie.' },
  { id: 6, title: 'Mangoose — identité', type: 'Identité visuelle', image: '/projects/project-6.jpg', detail: 'Piste graphique et déclinaison festive de l’identité de marque.' },
  { id: 7, title: 'One Land — inspiration cuisine', type: 'Publicité', image: '/projects/project-7.jpg', detail: 'Contenu promotionnel autour des usages et de la préparation.' },
  { id: 8, title: 'Inspiration déco événementielle', type: 'Social media', image: '/projects/project-8.jpg', detail: 'Moodboard et sélection d’inspirations pour la décoration événementielle.' },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } }
};

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .16 }} transition={{ delay }}>{children}</motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('accueil');
  const [filter, setFilter] = useState('Tout');
  const [selected, setSelected] = useState(null);
  const filters = ['Tout', 'Social media', 'Publicité', 'Identité visuelle'];
  const shown = filter === 'Tout' ? projects : projects.filter(p => p.type === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-35% 0px -55% 0px' });
    nav.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  const goTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };

  return <>
    <header className="topbar">
      <a className="brand" href="#accueil" onClick={e => { e.preventDefault(); goTo('accueil'); }}>
        <span className="brand-mark">S.</span><span>Salohy Raharison<small>PORTFOLIO · 2026</small></span>
      </a>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {nav.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={e => { e.preventDefault(); goTo(id); }}>{label}</a>)}
      </nav>
      <button className="menu-toggle" aria-label="Ouvrir le menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-dark" id="accueil">
        <div className="hero-grain" />
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="star star-a">✦</div><div className="star star-b">✧</div><div className="star star-c">✦</div>
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .16 } } }}>
          <motion.p className="eyebrow" variants={reveal}><span/> MARKETING DIGITAL · CRÉATION · COMMUNICATION</motion.p>
          <motion.h1 variants={reveal}>PORT<span>F</span>OLIO</motion.h1>
          <motion.div className="signature" variants={reveal}>Salohy Raharison</motion.div>
          <motion.p className="hero-intro" variants={reveal}>Des idées qui ont du sens.<br/>Des marques qui ont une histoire.</motion.p>
          <motion.div className="hero-actions" variants={reveal}>
            <button className="button button-light" onClick={() => goTo('projets')}>Découvrir mes projets <ArrowUpRight size={17}/></button>
            <button className="text-button" onClick={() => goTo('apropos')}>En savoir plus <ArrowDown size={15}/></button>
          </motion.div>
        </motion.div>
        <div className="hero-side-note">CRÉATIVITÉ<br/> & STRATÉGIE</div>
        <div className="hero-bottom"><span>ANTANANARIVO, MADAGASCAR</span><span>FAIT AVEC INTENTION <Sparkles size={13}/></span></div>
      </section>

      <section className="about section-light" id="apropos">
        <div className="section-index">01 / À PROPOS</div>
        <div className="about-layout">
          <Reveal className="about-title"><p className="eyebrow dark-eyebrow">QUI SUIS-JE ?</p><h2>Créer avec<br/><em>intention.</em></h2><div className="big-number">01</div></Reveal>
          <Reveal className="about-copy" delay={.12}>
            <p className="script-name">Salohy Raharison</p>
            <p className="lead">Jeune sortante et passionnée du marketing et du digital, j’aide les marques et les entreprises à valoriser leurs atouts et leur authenticité via des supports et des stratégies marketing innovants et rafraîchissants.</p>
            <p className="muted">J’aime faire dialoguer créativité, sens du détail et réflexion stratégique pour concevoir des communications qui racontent quelque chose et créent un lien avec leur public.</p>
            <button className="underlined-link" onClick={() => goTo('contact')}>Échangeons ensemble <ArrowUpRight size={16}/></button>
          </Reveal>
        </div>
        <div className="about-decoration">✳</div>
      </section>

      <Competences />

      <section className="education section-dark" id="formation">
        <div className="section-index light-index">03 / PARCOURS</div>
        <div className="education-layout">
          <Reveal className="education-heading"><p className="eyebrow">APPRENDRE · ÉVOLUER · TRANSMETTRE</p><h2>Formation<span>.</span></h2><p>Un parcours tourné vers le marketing, le digital et les outils numériques.</p></Reveal>
          <div className="timeline">
            <Reveal className="timeline-item"><div className="timeline-year">2026</div><div className="timeline-dot"/><div><h3>Licence en marketing digital</h3><p className="timeline-place">ESPIC Madagascar</p></div></Reveal>
            <Reveal className="timeline-item"><div className="timeline-year">2025</div><div className="timeline-dot"/><div><h3>Bacc+2 en Informatique et Management <small>(tronc commun)</small></h3><p className="timeline-place">ESPIC Madagascar</p></div></Reveal>
            <Reveal className="timeline-item"><div className="timeline-year">—</div><div className="timeline-dot"/><div><h3>BACC Série D</h3><p className="timeline-place">LCSMI</p></div></Reveal>
          </div>
        </div>
        <div className="certifications"><span className="panel-label">CERTIFICATIONS & FORMATIONS</span><div><span>Formation en assistanat virtuel</span><span>Certification marketing digital — Google Skillshop</span><span>DELF B2</span></div></div>
      </section>

      <section className="projects section-light" id="projets">
        <div className="section-index">04 / SÉLECTION CRÉATIVE</div>
        <Reveal><div className="projects-heading"><div><p className="eyebrow dark-eyebrow">QUELQUES RÉALISATIONS</p><h2>Projets<span>.</span></h2></div><p>Des univers différents, une même envie :<br/>faire passer le bon message.</p></div></Reveal>
        <Reveal delay={.1}><div className="studio-banner"><span className="studio-label">RÉALISÉS AVEC</span><span className="studio-name">{STUDIO}<motion.i className="studio-underline" initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:1.1,delay:.4,ease:[0.22,1,0.36,1]}}/></span><p>Tous les projets de cette sélection ont été conçus avec l’agence {STUDIO}.</p></div></Reveal>
        <div className="filters" role="group" aria-label="Filtrer les projets">{filters.map(f=><button key={f} className={filter===f?'filter active-filter':'filter'} onClick={()=>setFilter(f)}>{f}</button>)}</div>
        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {shown.map((p,i)=><motion.button layout key={p.id} className="project-card" onClick={()=>setSelected(p)} initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.96}} transition={{duration:.35,delay:i*.035}}>
              <div className="project-image"><img src={p.image} alt={p.title}/><span className="project-chip">{STUDIO}</span><span className="project-open"><ArrowUpRight/></span></div>
              <div className="project-meta"><div><span>{p.type}</span><h3>{p.title}</h3></div><span className="project-number">0{p.id}</span></div>
            </motion.button>)}
          </AnimatePresence>
        </motion.div>
        <p className="project-caption">Sélection de créations réalisées avec {STUDIO}. Ouvrez un aperçu pour découvrir chaque projet.</p>
      </section>

      <section className="contact section-cream" id="contact">
        <div className="section-index">05 / ET MAINTENANT ?</div>
        <Reveal className="contact-inner"><p className="eyebrow dark-eyebrow">UNE IDÉE, UN PROJET, UNE COLLABORATION</p><h2>Travaillons<br/><em>ensemble.</em></h2><p>Vous avez un projet en tête ou souhaitez échanger autour d’une idée ? Je serais ravie d’en discuter.</p><a className="button button-dark" href="mailto:">Me contacter <Mail size={17}/></a><span className="contact-note">SALOHY RAHARISON · MARKETING DIGITAL</span></Reveal>
      </section>
    </main>

    <footer className="footer"><a className="footer-brand" href="#accueil" onClick={e=>{e.preventDefault();goTo('accueil')}}>S.</a><span>© 2026 Salohy Raharison — Portfolio</span><button onClick={()=>goTo('accueil')}>Retour en haut ↑</button></footer>

    <AnimatePresence>
      {selected && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}>
        <motion.div className="project-modal" initial={{opacity:0,y:30,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:.98}} onClick={e=>e.stopPropagation()}>
          <button className="modal-close" aria-label="Fermer" onClick={()=>setSelected(null)}><X/></button>
          <img src={selected.image} alt={selected.title}/>
          <div className="modal-copy"><span>{selected.type} · PROJET {String(selected.id).padStart(2,'0')}</span><h3>{selected.title}</h3><p>{selected.detail}</p><span className="modal-credit">Réalisé avec <b>{STUDIO}</b></span></div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </>;
}

export default App;
