import { createFileRoute, useHydrated } from '@tanstack/react-router';
import { useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ArrowRight, Scissors, Crown, Sparkles, MapPin, Clock, Star, ChevronLeft, ChevronRight, Menu, X, MessageCircle } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { services, servicePrice, whatsappUrl } from '../lib/booking';
import interiorAsset from '../assets/interior.asset.json';
import fadeAsset from '../assets/fade.asset.json';
import beardAsset from '../assets/beard.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'NIKI BARBER SHOP — L’Art du Barbier' },
    { name: 'description', content: 'L’art du barbier à Charleroi et La Louvière. Coupes signature, barbe royale et rituels VIP. Réservez simplement sur WhatsApp.' },
    { property: 'og:title', content: 'NIKI BARBER SHOP — L’Art du Barbier' },
    { property: 'og:description', content: 'Deux salons. Une signature. Découvrez une nouvelle idée de l’élégance masculine.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { property: 'og:image', content: interiorAsset.url },
    { name: 'twitter:image', content: interiorAsset.url },
  ] }), component: Index,
});
const assets = { interior: interiorAsset.url, fade: fadeAsset.url, beard: beardAsset.url };
const nav = [['prestations', 'Prestations'], ['salons', 'Nos salons'], ['galerie', 'Galerie'], ['avis', 'Avis']] as const;
const reviews = [
  { text: 'Une coupe impeccable, un accueil au top. On sent la passion et le souci du détail. Mon nouveau rendez-vous incontournable.', name: 'Thomas D.', salon: 'Charleroi' },
  { text: 'Un vrai moment pour soi. La serviette chaude et les finitions de la barbe font toute la différence.', name: 'Julien M.', salon: 'La Louvière' },
  { text: 'Le cadre, l’accueil, le résultat : tout est à la hauteur. L’expérience VIP porte bien son nom.', name: 'Alexandre R.', salon: 'Charleroi' },
];
function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.8, delay }}>{children}</motion.div>;
}
function HexagonLights({ variant }: { variant: 'ceiling' | 'glass' }) {
  return <svg className={`hexagon-lights hexagon-${variant}`} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth={variant === 'ceiling' ? 2 : 1}>
    {Array.from({ length: 6 }, (_, column) => Array.from({ length: 3 }, (_, row) => {
      const x = column * 180 + 60;
      const y = row * 208 + (column % 2 ? 104 : 0) - 100;
      return <polygon key={`${column}-${row}`} points={`${x + 120},${y} ${x + 60},${y + 104} ${x - 60},${y + 104} ${x - 120},${y} ${x - 60},${y - 104} ${x + 60},${y - 104}`} />;
    }))}
  </g></svg>;
}
function SectionHeading({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return <Reveal className="section-heading"><span className="eyebrow">{label}</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</Reveal>;
}
function Index() {
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const entrance = useRef<HTMLDivElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: entrance, offset: ['start start', 'end end'] });
  const left = useTransform(scrollYProgress, [0.03, 0.72], ['0%', '-102%']);
  const right = useTransform(scrollYProgress, [0.03, 0.72], ['0%', '102%']);
  const interiorScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const headlineOpacity = useTransform(scrollYProgress, [0.35, 0.75], [0, 1]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const [booking, setBooking] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [salon, setSalon] = useState('Charleroi');
  const [service, setService] = useState<string>(services[0].name);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('10:00');
  const [review, setReview] = useState(0);
  function book(branch?: string, selected?: string) { if (branch) setSalon(branch); if (selected) setService(selected); setBooking(true); setMobileNav(false); }
  const activeReview = reviews[review]!;
  return <div className="niki-site">
    <header className="site-header">
      <a href="#accueil" className="wordmark" aria-label="NIKI BARBER SHOP, accueil">NIKI<span>BARBER SHOP</span></a>
      <nav className="desktop-nav" aria-label="Navigation principale">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <div className="header-actions"><button className="button-gold header-book" onClick={() => book()}>Réserver <ArrowUpRight size={15} /></button><button className="menu-button" aria-label={mobileNav ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X size={22} /> : <Menu size={22} />}</button></div>
    </header>
    {mobileNav && <nav className="mobile-nav" aria-label="Navigation mobile">{nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMobileNav(false)}>{label}</a>)}</nav>}
    <main>
      <div id="accueil" ref={entrance} className={`entrance ${reduced ? 'reduced' : ''}`}>
        <div className="entrance-stage">
          <motion.img style={{ scale: reduced ? 1 : interiorScale }} className="interior-image" src={assets.interior} alt="Intérieur d’un salon élégant aux fauteuils noirs et miroirs dorés" width={1536} height={864} fetchPriority="high" />
          <div className="interior-shade" />
          <HexagonLights variant="ceiling" />
          <motion.div className="interior-copy" style={{ opacity: reduced ? 1 : headlineOpacity }}>
            <span className="eyebrow">BIENVENUE CHEZ NIKI</span><h1>L’élégance est<br />dans le <em>détail.</em></h1><span className="gold-divider" /><p>Plus qu’une coupe. Une signature.</p><button className="button-gold" onClick={() => book()}>Réserver sur WhatsApp <ArrowUpRight size={17} /></button>
          </motion.div>
          {!reduced && <>
            {(['left', 'right'] as const).map(side => <motion.div key={side} className={`salon-door door-${side}`} style={{ x: side === 'left' ? left : right }} aria-hidden="true"><div className="door-inset" /><HexagonLights variant="glass" /><div className="door-brand"><span className="door-kicker">L’EXCELLENCE AU MASCULIN</span><div className="door-name">NIKI</div><div className="door-subname">BARBER SHOP</div><span className="door-line" /><p>L’Art du Barbier</p><span className="door-cities">CHARLEROI <span>•</span> LA LOUVIÈRE</span></div><span className="door-handle" /></motion.div>)}
            <motion.button className="scroll-cue" style={{ opacity: cueOpacity }} onClick={() => window.scrollTo({ top: window.innerHeight * 1.25, behavior: 'smooth' })}>FAITES DÉFILER POUR ENTRER<ArrowDown size={19} /><span>UN AUTRE ART DE PRENDRE SOIN DE SOI</span></motion.button>
          </>}
          <div className="entrance-foot"><span>CHARLEROI & LA LOUVIÈRE, BELGIQUE</span><span>LA PRÉCISION. LE STYLE. L’EXCELLENCE.</span></div>
        </div>
      </div>
      <section className="intro-strip"><span>L’ART DU BARBIER</span><span className="tiny-diamond">✦</span><span>LE SENS DU DÉTAIL</span><span className="tiny-diamond">✦</span><span>UNE SIGNATURE UNIQUE</span><span className="tiny-diamond">✦</span><span>DEUX ADRESSES D’EXCEPTION</span></section>
      <section id="prestations" className="section services-section">
        <SectionHeading label="LE SAVOIR-FAIRE NIKI" title="L’allure, sur mesure." subtitle="Des gestes précis. Des rituels soignés. Un style qui n’appartient qu’à vous." />
        <div className="service-grid">{services.map((item, i) => { const Icon = i === 0 ? Scissors : i === 1 ? Scissors : i === 2 || item.price === null ? Crown : Sparkles; return <Reveal key={item.name} className={item.price === null ? 'artist-service-wrap' : ''} delay={i * .08}><button className={`service-card ${i === 2 ? 'vip-card' : ''} ${item.price === null ? 'artist-service-card' : ''}`} onClick={() => book(undefined, item.name)}>{i === 2 && <span className="vip-tag">LE RITUEL SIGNATURE</span>}<div className="service-top"><Icon size={30} strokeWidth={1} /><span className="service-number">0{i + 1}</span></div><h3>{item.short}</h3><p>{item.detail}</p><div className="service-bottom"><span className={`price ${item.price === null ? 'quote-price' : ''}`}>{item.price === null ? servicePrice(item.price) : <>{item.price}<small>€</small></>}</span><span className="service-duration">{item.duration}<ArrowUpRight size={18} /></span></div></button></Reveal>; })}</div>
        <Reveal className="section-note"><span className="tiny-diamond">✦</span> Chaque prestation inclut les conseils de votre barbier.</Reveal>
      </section>
      <section className="section backstage-section" aria-labelledby="backstage-title">
        <Reveal className="backstage-block">
          <div className="backstage-visual" aria-hidden="true"><div className="studio-ring" /><div className="studio-ring-inner" /><span className="backstage-visual-label">STUDIO PRECISION<br /><span>BACKSTAGE ATTITUDE</span></span></div>
          <div className="backstage-copy"><span className="eyebrow">DU FAUTEUIL AUX COULISSES</span><h2 id="backstage-title">Expérience VIP & Backstage <em>— Le Barbier des Artistes</em></h2><p>La précision du studio. L’énergie de la scène. Sous la lumière du ring-light, chaque ligne est travaillée pour une allure impeccable, jusque sous les projecteurs.</p><p>DJs, performers et événements VIP : NIKI accompagne les artistes avec des retouches privées en backstage, des finitions soignées et une attention discrète, avant leur entrée en scène.</p><div className="backstage-details"><span>PRÉCISION RING-LIGHT</span><span>RETOUCHES PRIVÉES</span><span>ÉVÉNEMENTS VIP</span></div><button className="text-link" onClick={() => book(undefined, 'Préparation Scène & Événements (VIP Artist Touch-Up)')}>Parlons de votre événement <ArrowUpRight size={17} /></button></div>
        </Reveal>
      </section>
      <section className="craft-section"><Reveal className="craft-image"><img src={assets.beard} alt="Le geste précis du barbier lors d’une taille de barbe" width={768} height={1024} loading="lazy" /><span className="image-caption">LA MAÎTRISE DU GESTE.</span></Reveal><Reveal className="craft-copy"><span className="eyebrow">PLUS QU’UN MÉTIER. UNE PASSION.</span><h2>Le style se voit.<br />Le savoir-faire<br /><em>se ressent.</em></h2><p>Chez NIKI, chaque détail compte. De la première consultation aux dernières finitions, nous prenons le temps de révéler votre style.</p><p>Un cadre raffiné, des gestes maîtrisés et une attention sincère. Bienvenue dans votre nouveau rituel.</p><a className="text-link" href="#salons">Découvrez nos salons <ArrowUpRight size={17} /></a></Reveal></section>
      <section id="salons" className="section salons-section"><SectionHeading label="DEUX ADRESSES. UNE MÊME EXIGENCE." title="Votre prochain rendez-vous." subtitle="L’expérience NIKI, au cœur de votre ville." /><div className="salon-grid">{['Charleroi', 'La Louvière'].map((branch, i) => <Reveal key={branch} delay={i * .12}><article className="location-card"><div className="location-top"><span className="eyebrow">SALON 0{i + 1}</span><MapPin size={25} strokeWidth={1} /></div><h3>{branch}</h3><p className="location-address">{branch}, Belgique</p><div className="hours"><Clock size={16} /><span>Mardi – Samedi <strong>09h30 – 19h30</strong></span></div><p className="closed-note">Fermé le dimanche et le lundi</p><div className="location-buttons"><button className="button-gold" onClick={() => book(branch)}>Réserver ici <ArrowUpRight size={16} /></button><a className="button-outline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('NIKI BARBER SHOP ' + branch + ' Belgique')}`} target="_blank" rel="noreferrer">Itinéraire <ArrowUpRight size={15} /></a></div></article></Reveal>)}</div></section>
      <section id="galerie" className="section gallery-section"><div className="gallery-heading"><SectionHeading label="LA SIGNATURE NIKI" title="L’excellence en images." /><div className="gallery-controls"><button aria-label="Photos précédentes" onClick={() => gallery.current?.scrollBy({ left: -400, behavior: reduced ? 'instant' : 'smooth' })}><ChevronLeft size={19} /></button><button aria-label="Photos suivantes" onClick={() => gallery.current?.scrollBy({ left: 400, behavior: reduced ? 'instant' : 'smooth' })}><ChevronRight size={19} /></button></div></div><div className="lookbook" ref={gallery}>{[{ src: assets.fade, title: 'La coupe signature', tag: 'PRÉCISION & CARACTÈRE' }, { src: assets.beard, title: 'L’art de la barbe', tag: 'LE SOUCI DU DÉTAIL' }, { src: assets.interior, title: 'Un cadre d’exception', tag: 'L’EXPÉRIENCE NIKI' }].map((photo, i) => <Reveal className="lookbook-item" key={photo.title} delay={i * .1}><div className="lookbook-image"><motion.img whileHover={{ scale: reduced ? 1 : 1.05 }} transition={{ duration: .7 }} src={photo.src} alt={photo.title} width={768} height={1024} loading="lazy" /></div><span className="eyebrow">{photo.tag}</span><h3>{photo.title}</h3></Reveal>)}</div><p className="gallery-note">Une inspiration de l’univers NIKI — visuels d’ambiance.</p></section>
      <section id="avis" className="section reviews-section"><SectionHeading label="VOTRE CONFIANCE, NOTRE FIERTÉ" title="Ils ont choisi NIKI." /><Reveal><div className="review-rating">5.0 <span>★★★★★</span></div><span className="review-example">APERÇU D’AVIS · TÉMOIGNAGES ILLUSTRATIFS</span><div className="review-content"><AnimatePresence mode="wait"><motion.div key={review} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}><p className="review-quote">« {activeReview.text} »</p><strong>{activeReview.name}</strong><span className="review-branch">Salon de {activeReview.salon}</span></motion.div></AnimatePresence></div><div className="review-dots">{reviews.map((_, i) => <button key={i} aria-label={`Voir l’avis ${i + 1}`} aria-pressed={i === review} className={i === review ? 'active' : ''} onClick={() => setReview(i)} />)}</div></Reveal></section>
      <section className="final-cta"><Reveal><span className="eyebrow">VOTRE STYLE MÉRITE L’EXCELLENCE.</span><h2>À vous de faire<br /><em>bonne impression.</em></h2><button className="button-gold" onClick={() => book()}>Réserver sur WhatsApp <ArrowUpRight size={17} /></button><p>Un message. Un rendez-vous. Votre nouvelle signature.</p></Reveal></section>
    </main>
    <footer className="site-footer"><a className="wordmark" href="#accueil">NIKI<span>BARBER SHOP</span></a><p>L’Art du Barbier • Charleroi & La Louvière</p><span>© {2026} NIKI BARBER SHOP</span><a href="#accueil" aria-label="Retour en haut"><ArrowUpRight size={20} /></a></footer>
    {hydrated && <button className="floating-whatsapp" aria-label="Réserver avec WhatsApp" onClick={() => book()}><MessageCircle size={24} strokeWidth={1.6} /><span>Réserver</span></button>}
    <Dialog.Root open={booking} onOpenChange={setBooking}><Dialog.Portal><Dialog.Overlay className="booking-overlay" /><Dialog.Content className="booking-dialog"><Dialog.Close className="dialog-close" aria-label="Fermer la réservation"><X size={20} /></Dialog.Close><span className="eyebrow">VOTRE PROCHAIN RITUEL</span><Dialog.Title>Réservez votre instant.</Dialog.Title><Dialog.Description>Choisissez vos préférences. Votre barbier confirmera le rendez-vous sur WhatsApp.</Dialog.Description><form onSubmit={e => { e.preventDefault(); window.open(whatsappUrl(salon, service, day, time), '_blank', 'noopener,noreferrer'); }}><fieldset><legend>01 · Votre salon</legend><div className="salon-selector">{['Charleroi', 'La Louvière'].map(branch => <button type="button" key={branch} aria-pressed={salon === branch} className={salon === branch ? 'selected' : ''} onClick={() => setSalon(branch)}><MapPin size={15} />{branch}</button>)}</div></fieldset><label htmlFor="service">02 · Votre prestation</label><select id="service" value={service} onChange={e => setService(e.target.value)}>{services.map(item => <option key={item.name} value={item.name}>{item.name} — {servicePrice(item.price)}</option>)}</select><div className="date-time"><div><label htmlFor="day">03 · Jour souhaité</label><input id="day" type="date" required value={day} onChange={e => setDay(e.target.value)} /></div><div><label htmlFor="time">04 · Heure souhaitée</label><input id="time" type="time" required value={time} onChange={e => setTime(e.target.value)} /></div></div><button type="submit" className="button-gold confirm-booking">Confirmer via WhatsApp <ArrowUpRight size={18} /></button><p className="booking-note">La réservation sera confirmée par votre salon.<br />Numéro WhatsApp de démonstration.</p></form></Dialog.Content></Dialog.Portal></Dialog.Root>
  </div>;
}
