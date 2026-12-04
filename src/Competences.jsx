import React from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { Scissors } from 'lucide-react';

/* ------------------------------------------------------------------
   Mise en page calquée sur la maquette Canva (1920 × 1080).
   Les coordonnées x / y / w ci-dessous sont celles de la maquette ;
   le CSS les convertit en unités fluides (--u = 1/1920 de la largeur).
------------------------------------------------------------------- */

const hardSkills = [
  { t: 'Marketing', x: 108, y: 108, w: 323 },
  { t: 'Graphic design', x: 450, y: 108, w: 322 },
  { t: 'montage vidéo', x: 108, y: 203, w: 323 },
  { t: 'copywriting', x: 450, y: 204, w: 322 },
  { t: 'réseaux sociaux', x: 108, y: 298, w: 323 },
  { t: 'stratégies de communication', x: 450, y: 298, w: 680 },
];

const softSkills = [
  { t: 'gestion du temps', x: 1103, y: 748, w: 352 },
  { t: 'créativité', x: 1488, y: 748, w: 323 },
  { t: 'culture numérique', x: 1000, y: 842, w: 455 },
  { t: 'sens du relationnel', x: 1462, y: 842, w: 381 },
  { t: 'réactif', x: 1132, y: 936, w: 323 },
  { t: 'proactivité', x: 1488, y: 936, w: 323 },
];

/* Logiciels — modifiez simplement cette liste.
   • kind : 'adobe' | 'office' | 'dark'
   • abbr : lettres affichées dans l'icône
   • logo : (optionnel) chemin d'un vrai logo placé dans /public/logos/, ex. '/logos/premiere.png'
            -> il remplace l'icône dessinée. */
const software = [
  {
    group: 'Montage vidéo',
    items: [
      { name: 'Premiere Pro', kind: 'adobe', abbr: 'Pr', bg: '#00005b', fg: '#9999ff' },
      { name: 'After Effects', kind: 'adobe', abbr: 'Ae', bg: '#00005b', fg: '#9999ff' },
      { name: 'CapCut', kind: 'dark' },
    ],
  },
  {
    group: 'Adobe',
    items: [
      { name: 'Photoshop', kind: 'adobe', abbr: 'Ps', bg: '#001e36', fg: '#31a8ff' },
      { name: 'Illustrator', kind: 'adobe', abbr: 'Ai', bg: '#330000', fg: '#ff9a00' },
      { name: 'InDesign', kind: 'adobe', abbr: 'Id', bg: '#49021f', fg: '#ff3366' },
    ],
  },
  {
    group: 'Office',
    items: [
      { name: 'Word', kind: 'office', abbr: 'W', bg: '#185abd' },
      { name: 'Excel', kind: 'office', abbr: 'X', bg: '#107c41' },
      { name: 'PowerPoint', kind: 'office', abbr: 'P', bg: '#c43e1c' },
    ],
  },
];

const ease = [0.22, 1, 0.36, 1];

/* Animation « slide » : l'élément glisse depuis x (px ou %) jusqu'à sa place */
const slide = (x, delay = 0) => ({
  initial: { x, opacity: 0 },
  whileInView: { x: 0, opacity: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.95, ease, delay },
});

function Pill({ p, i }) {
  return (
    <motion.span
      className="sk-pill"
      style={{ '--x': String(p.x), '--y': String(p.y), '--w': String(p.w) }}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease, delay: i * 0.08 }}
    >
      {p.t}
    </motion.span>
  );
}

function SoftwareBadge({ item }) {
  if (item.logo) {
    return <img className="sw-badge sw-img" src={item.logo} alt="" />;
  }
  if (item.kind === 'dark') {
    return (
      <span className="sw-badge sw-dark" aria-hidden="true">
        <Scissors style={{ width: '46%', height: '46%' }} strokeWidth={1.8} />
      </span>
    );
  }
  return (
    <span
      className={`sw-badge sw-${item.kind}`}
      style={{ '--bg': item.bg, '--fg': item.fg || '#fff' }}
      aria-hidden="true"
    >
      {item.abbr}
    </span>
  );
}

function SoftwareIcon({ item, delay }) {
  return (
    <motion.div className="sw-item" {...slide(-70, delay)}>
      <motion.div whileHover={{ y: -8, scale: 1.07 }} transition={{ type: 'spring', stiffness: 320, damping: 18 }}>
        <SoftwareBadge item={item} />
      </motion.div>
      <span className="sw-name">{item.name}</span>
    </motion.div>
  );
}

/* « Logiciels » en script : rendu deux fois (brun au-dessus du bandeau, blanc à l'intérieur)
   pour reproduire l'effet de la maquette. Les deux copies glissent en même temps. */
function LogicielsTitle() {
  const word = (
    <svg viewBox="0 0 430 280" aria-hidden="true">
      <text x="12" y="165" textLength="395" lengthAdjust="spacingAndGlyphs">Logiciels</text>
    </svg>
  );
  return (
    <>
      <div className="sk-logi-layer sk-logi-brown">
        <motion.h3 className="sk-logi" aria-label="Logiciels" {...slide(140)}>{word}</motion.h3>
      </div>
      <div className="sk-logi-layer sk-logi-white" aria-hidden="true">
        <motion.div className="sk-logi" {...slide(140)}>{word}</motion.div>
      </div>
    </>
  );
}

export default function Competences() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="skills" id="competences">
        <div className="sk-canvas">
          {/* COMPETENCES */}
          <motion.h2 className="sk-big sk-big-top" aria-label="Compétences" {...slide('18%')}>
            <svg viewBox="0 0 1620 260" aria-hidden="true">
              <text x="0" y="235" textLength="1595" lengthAdjust="spacingAndGlyphs">COMPETENCES</text>
            </svg>
          </motion.h2>

          <div className="sk-group">
            {hardSkills.map((p, i) => <Pill key={p.t} p={p} i={i} />)}
          </div>

          {/* LOGICIELS + bandeau brun avec les icônes */}
          <LogicielsTitle />
          <div className="sk-band">
            <div className="sk-software">
              {software.map((g, gi) => (
                <div className="sw-group" key={g.group}>
                  <motion.span className="sw-group-label" {...slide(-50, gi * 0.18)}>{g.group}</motion.span>
                  <div className="sw-row">
                    {g.items.map((it, ii) => (
                      <SoftwareIcon key={it.name} item={it} delay={0.15 + gi * 0.2 + ii * 0.09} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SOFT SKILLS */}
          <motion.h3 className="sk-big sk-big-soft" aria-label="Soft skills" {...slide('-18%')}>
            <svg viewBox="0 0 1230 235" aria-hidden="true">
              <text x="0" y="227" textLength="1202" lengthAdjust="spacingAndGlyphs">SOFT SKILLS</text>
            </svg>
          </motion.h3>

          <div className="sk-group">
            {softSkills.map((p, i) => <Pill key={p.t} p={p} i={i} />)}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
