import { createFileRoute, useHydrated } from '@tanstack/react-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, useAnimationControls, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Scissors, Crown, Sparkles, MapPin, Clock, ChevronLeft, ChevronRight, Menu, X, MessageCircle } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { localizedService, quickWhatsappUrl, salons, services, servicePrice, socials, whatsappUrl, type Language } from '../lib/booking';
import { copy, reviews } from '../lib/i18n';
const assets = {
  interior: '/images/niki-interior.jpg',
  fade: '/images/niki-signature.jpg',
  beard: '/images/niki-craft.jpg',
};

function imageFallback(event: { currentTarget: HTMLImageElement }) {
  event.currentTarget.classList.add('image-failed');
}

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'NIKI BARBER SHOP — L’Art du Barbier' },
    { name: 'description', content: 'L’art du barbier à Charleroi et La Louvière. Coupes signature, barbe royale et rituels VIP. Réservez simplement sur WhatsApp.' },
    { property: 'og:title', content: 'NIKI BARBER SHOP — L’Art du Barbier' },
    { property: 'og:description', content: 'Deux salons. Une signature. Découvrez une nouvelle idée de l’élégance masculine.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Index,
});

const nav = ['prestations', 'salons', 'galerie', 'avis'] as const;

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

function SocialIcon({ name }: { name: 'Instagram' | 'Facebook' }) {
  return name === 'Instagram'
    ? <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r=".6" fill="currentColor" /></svg>
    : <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>;
}

function SocialLinks({ label }: { label: string }) {
  return <div className="social-links" role="group" aria-label={label}>{socials.map(item => <a key={item.name} className="social-link" href={item.url} target="_blank" rel="noopener noreferrer"><span className="social-icon"><SocialIcon name={item.name} /></span><span className="social-text"><b>{item.name}</b><small>{item.handle}</small></span></a>)}</div>;
}

function SectionHeading({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return <Reveal className="section-heading"><span className="eyebrow">{label}</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</Reveal>;
}

function Index() {
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const languageControls = useAnimationControls();
  const [language, setLanguage] = useState<Language>('fr');
  const t = copy[language];
  const entrance = useRef<HTMLDivElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: entrance, offset: ['start start', 'end end'] });
  const left = useTransform(scrollYProgress, [0.03, 0.72], ['0%', '-102%']);
  const right = useTransform(scrollYProgress, [0.03, 0.72], ['0%', '102%']);
  const interiorScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const doorOpacity = useTransform(scrollYProgress, [0.08, 0.35], [1, 0]);
  const headlineOpacity = useTransform(scrollYProgress, [0.35, 0.75], [0, 1]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const [booking, setBooking] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [quickPick, setQuickPick] = useState(false);
  const [salon, setSalon] = useState('Charleroi');
  const [service, setService] = useState<string>(services[0].name);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('10:00');
  const [review, setReview] = useState(0);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.metaTitle;
  }, [language, t.metaTitle]);

  async function changeLanguage(next: Language) {
    if (next === language) return;
    if (reduced) {
      setLanguage(next);
      return;
    }
    await languageControls.start({ opacity: 0.6, transition: { duration: 0.12 } });
    setLanguage(next);
    await languageControls.start({ opacity: 1, transition: { duration: 0.28 } });
  }

  function book(branch?: string, selected?: string) {
    if (branch) setSalon(branch);
    if (selected) setService(selected);
    setBooking(true);
    setMobileNav(false);
  }

  const activeReview = reviews[language][review]!;
  const galleryPhotos = t.galleryItems.map((photo, i) => ({ ...photo, src: [assets.fade, assets.beard, assets.interior][i]! }));

  return <motion.div className="niki-site" animate={languageControls} initial={false}>
    <header className="site-header">
      <a href="#accueil" className="wordmark" aria-label={t.homeLabel}>NIKI<span>BARBER SHOP</span></a>
      <nav className="desktop-nav" aria-label={t.mainNav}>{nav.map((id, i) => <a key={id} href={`#${id}`}>{t.nav[i]}</a>)}</nav>
      <div className="header-actions">
        <div className="language-toggle" role="group" aria-label={t.languageChoice}>
          <button type="button" aria-label={t.switchFrench} aria-pressed={language === 'fr'} onClick={() => void changeLanguage('fr')}>FR</button>
          <span aria-hidden="true">|</span>
          <button type="button" aria-label={t.switchEnglish} aria-pressed={language === 'en'} onClick={() => void changeLanguage('en')}>EN</button>
        </div>
        <button className="button-gold header-book" onClick={() => book()}>{t.book} <ArrowUpRight size={15} /></button>
        <button className="menu-button" aria-label={mobileNav ? t.closeMenu : t.openMenu} onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </header>
    {mobileNav && <nav className="mobile-nav" aria-label={t.mobileNav}>{nav.map((id, i) => <a key={id} href={`#${id}`} onClick={() => setMobileNav(false)}>{t.nav[i]}</a>)}<SocialLinks label={t.socialNav} /></nav>}
    <main>
      <div id="accueil" ref={entrance} className={`entrance ${reduced ? 'reduced' : ''}`}>
        <div className="entrance-stage">
          <motion.img style={{ scale: reduced ? 1 : interiorScale }} className="interior-image" src={assets.interior} onError={imageFallback} alt={t.interiorAlt} width={1536} height={864} fetchPriority="high" />
          <div className="interior-shade" />
          <HexagonLights variant="ceiling" />
          <motion.div className="interior-copy" style={{ opacity: reduced ? 1 : headlineOpacity }}>
            <span className="eyebrow">{t.welcome}</span><h1>{t.heroLine1}<br />{t.heroLine2} <em>{t.heroAccent}</em></h1><span className="gold-divider" /><p>{t.heroTagline}</p><button className="button-gold" onClick={() => setQuickPick(true)}>{t.bookWhatsapp} <ArrowUpRight size={17} /></button>
          </motion.div>
          {!reduced && <>
            {(['left', 'right'] as const).map(side => <motion.div key={side} className={`salon-door door-${side}`} style={{ x: side === 'left' ? left : right, opacity: doorOpacity }} aria-hidden="true"><div className="door-inset" /><HexagonLights variant="glass" /><div className="door-brand"><span className="door-kicker">{t.doorKicker}</span><div className="door-name">NIKI</div><div className="door-subname">BARBER SHOP</div><span className="door-line" /><p>{t.doorArt}</p><span className="door-cities">CHARLEROI <span>•</span> LA LOUVIÈRE</span></div><span className="door-handle" /></motion.div>)}
            <motion.button className="scroll-cue" style={{ opacity: cueOpacity }} onClick={() => window.scrollTo({ top: window.innerHeight * 1.25, behavior: 'smooth' })}><b className="scroll-cue-label">{t.scroll}</b><ArrowDown size={19} /><span>{t.scrollSub}</span></motion.button>
          </>}
          <div className="entrance-foot"><span>{t.entranceLocation}</span><span>{t.entrancePromise}</span></div>
        </div>
      </div>
      <section className="intro-strip"><span>{t.intro[0]}</span><span className="tiny-diamond">✦</span><span>{t.intro[1]}</span><span className="tiny-diamond">✦</span><span>{t.intro[2]}</span><span className="tiny-diamond">✦</span><span>{t.intro[3]}</span></section>
      <section id="prestations" className="section services-section">
        <SectionHeading label={t.servicesLabel} title={t.servicesTitle} subtitle={t.servicesSubtitle} />
        <div className="service-grid">{services.map((item, i) => {
          const Icon = i === 0 ? Scissors : i === 1 ? Scissors : i === 2 || item.price === null ? Crown : Sparkles;
          const translated = localizedService(item, language);
          return <Reveal key={item.name} className={item.price === null ? 'artist-service-wrap' : ''} delay={i * .08}><button className={`service-card ${i === 2 ? 'vip-card' : ''} ${item.price === null ? 'artist-service-card' : ''}`} onClick={() => book(undefined, item.name)}>{i === 2 && <span className="vip-tag">{t.vipTag}</span>}<div className="service-top"><Icon size={30} strokeWidth={1} /><span className="service-number">0{i + 1}</span></div><h3>{translated.short}</h3><p>{translated.detail}</p><div className="service-bottom"><span className={`price ${item.price === null ? 'quote-price' : ''}`}>{item.price === null ? servicePrice(item.price, language) : <>{item.price}<small>€</small></>}</span><span className="service-duration">{translated.duration}<ArrowUpRight size={18} /></span></div></button></Reveal>;
        })}</div>
        <Reveal className="section-note"><span className="tiny-diamond">✦</span> {t.serviceNote}</Reveal>
      </section>
      <section className="section backstage-section" aria-labelledby="backstage-title">
        <Reveal className="backstage-block">
          <div className="backstage-visual" aria-hidden="true"><div className="studio-ring" /><div className="studio-ring-inner" /><span className="backstage-visual-label">{t.studioPrecision}<br /><span>{t.backstageAttitude}</span></span></div>
          <div className="backstage-copy"><span className="eyebrow">{t.backstageLabel}</span><h2 id="backstage-title">{t.backstageTitle} <em>{t.backstageAccent}</em></h2><p>{t.backstageP1}</p><p>{t.backstageP2}</p><div className="backstage-details">{t.backstageDetails.map(detail => <span key={detail}>{detail}</span>)}</div><button className="text-link" onClick={() => book(undefined, services[4].name)}>{t.backstageCta} <ArrowUpRight size={17} /></button></div>
        </Reveal>
      </section>
      <section className="craft-section"><Reveal className="craft-image"><img src={assets.beard} onError={imageFallback} alt={t.beardAlt} width={768} height={1024} loading="lazy" /><span className="image-caption">{t.craftCaption}</span></Reveal><Reveal className="craft-copy"><span className="eyebrow">{t.craftLabel}</span><h2>{t.craftLine1}<br />{t.craftLine2}<br /><em>{t.craftAccent}</em></h2><p>{t.craftP1}</p><p>{t.craftP2}</p><a className="text-link" href="#salons">{t.craftCta} <ArrowUpRight size={17} /></a></Reveal></section>
      <section id="salons" className="section salons-section"><SectionHeading label={t.salonsLabel} title={t.salonsTitle} subtitle={t.salonsSubtitle} /><div className="salon-grid">{salons.map(({ name: branch, address, phone, whatsapp }, i) => <Reveal key={branch} delay={i * .12}><article className="location-card"><div className="location-top"><span className="eyebrow">{t.salonNumber} 0{i + 1}</span><MapPin size={25} strokeWidth={1} /></div><h3>{branch}</h3><p className="location-address">{address}, {t.country}</p><p className="location-address"><a href={`tel:+${whatsapp}`}>{t.phoneLabel} {phone}</a></p><div className="hours"><Clock size={16} /><span>{t.openingDays} <strong>09h30 – 19h30</strong></span></div><p className="closed-note">{t.closed}</p><div className="location-buttons"><a className="button-gold" href={quickWhatsappUrl(branch, language)} target="_blank" rel="noopener noreferrer">{t.bookHere} <ArrowUpRight size={16} /></a><a className="button-outline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('NIKI BARBER SHOP ' + address + ' Belgique')}`} target="_blank" rel="noopener noreferrer">{t.directions} <ArrowUpRight size={15} /></a></div></article></Reveal>)}</div></section>
      <section id="galerie" className="section gallery-section"><div className="gallery-heading"><SectionHeading label={t.galleryLabel} title={t.galleryTitle} /><div className="gallery-controls"><button aria-label={t.previousPhotos} onClick={() => gallery.current?.scrollBy({ left: -400, behavior: reduced ? 'instant' : 'smooth' })}><ChevronLeft size={19} /></button><button aria-label={t.nextPhotos} onClick={() => gallery.current?.scrollBy({ left: 400, behavior: reduced ? 'instant' : 'smooth' })}><ChevronRight size={19} /></button></div></div><div className="lookbook" ref={gallery}>{galleryPhotos.map((photo, i) => <Reveal className="lookbook-item" key={photo.title} delay={i * .1}><div className="lookbook-image"><motion.img whileHover={{ scale: reduced ? 1 : 1.05 }} transition={{ duration: .7 }} src={photo.src} onError={imageFallback} alt={photo.title} width={768} height={1024} loading="lazy" /></div><span className="eyebrow">{photo.tag}</span><h3>{photo.title}</h3></Reveal>)}</div><p className="gallery-note">{t.galleryNote}</p></section>
      <section id="avis" className="section reviews-section"><SectionHeading label={t.reviewsLabel} title={t.reviewsTitle} /><Reveal><div className="review-rating">5.0 <span>★★★★★</span></div><div className="review-content"><AnimatePresence mode="wait"><motion.div key={`${language}-${review}`} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}><p className="review-quote">« {activeReview.text} »</p><strong>{activeReview.name}</strong><span className="review-branch">{t.reviewAt} {activeReview.salon}</span></motion.div></AnimatePresence></div><div className="review-dots">{reviews[language].map((_, i) => <button key={i} aria-label={`${t.showReview} ${i + 1}`} aria-pressed={i === review} className={i === review ? 'active' : ''} onClick={() => setReview(i)} />)}</div></Reveal></section>
      <section className="final-cta"><Reveal><span className="eyebrow">{t.finalLabel}</span><h2>{t.finalLine1}<br /><em>{t.finalAccent}</em></h2><button className="button-gold" onClick={() => book()}>{t.bookWhatsapp} <ArrowUpRight size={17} /></button><p>{t.finalTagline}</p></Reveal></section>
    </main>
    <footer className="site-footer"><div className="footer-connect"><div className="footer-column"><span className="eyebrow">{t.followUs}</span><SocialLinks label={t.socialNav} /></div><div className="footer-column"><span className="eyebrow">{t.whatsappDirect}</span><div className="footer-whatsapp">{salons.map(item => <a key={item.name} className="social-link" href={quickWhatsappUrl(item.name, language)} target="_blank" rel="noopener noreferrer"><span className="social-icon"><MessageCircle size={17} strokeWidth={1.5} /></span><span className="social-text"><b>{item.name}</b><small>{item.phone}</small></span></a>)}</div></div></div><a className="wordmark" href="#accueil">NIKI<span>BARBER SHOP</span></a><p>{t.footerTagline}</p><span>© {2026} NIKI BARBER SHOP</span><a href="#accueil" aria-label={t.backToTop}><ArrowUpRight size={20} /></a></footer>
    {hydrated && <button className="floating-whatsapp" aria-label={t.floatingBook} onClick={() => setQuickPick(true)}><MessageCircle size={24} strokeWidth={1.6} /><span>{t.book}</span></button>}
    <Dialog.Root open={quickPick} onOpenChange={setQuickPick}><Dialog.Portal><Dialog.Overlay className="booking-overlay" /><Dialog.Content className="booking-dialog"><Dialog.Close className="dialog-close" aria-label={t.bookingClose}><X size={20} /></Dialog.Close><span className="eyebrow">WhatsApp</span><Dialog.Title>{t.pickSalon}</Dialog.Title><Dialog.Description>{t.pickSalonText}</Dialog.Description><div className="salon-selector">{salons.map(item => <a key={item.name} href={quickWhatsappUrl(item.name, language)} target="_blank" rel="noopener noreferrer" onClick={() => setQuickPick(false)}><MapPin size={15} />{item.name}</a>)}</div><button type="button" className="text-link" onClick={() => { setQuickPick(false); book(); }}>{t.bookingTitle} <ArrowUpRight size={16} /></button></Dialog.Content></Dialog.Portal></Dialog.Root>
    <Dialog.Root open={booking} onOpenChange={setBooking}><Dialog.Portal><Dialog.Overlay className="booking-overlay" /><Dialog.Content className="booking-dialog"><Dialog.Close className="dialog-close" aria-label={t.bookingClose}><X size={20} /></Dialog.Close><span className="eyebrow">{t.bookingEyebrow}</span><Dialog.Title>{t.bookingTitle}</Dialog.Title><Dialog.Description>{t.bookingDescription}</Dialog.Description><form onSubmit={e => { e.preventDefault(); window.open(whatsappUrl(salon, service, day, time, language), '_blank', 'noopener,noreferrer'); }}><fieldset><legend>{t.bookingSalon}</legend><div className="salon-selector">{['Charleroi', 'La Louvière'].map(branch => <button type="button" key={branch} aria-pressed={salon === branch} className={salon === branch ? 'selected' : ''} onClick={() => setSalon(branch)}><MapPin size={15} />{branch}</button>)}</div></fieldset><label htmlFor="service">{t.bookingService}</label><select id="service" value={service} onChange={e => setService(e.target.value)}>{services.map(item => <option key={item.name} value={item.name}>{localizedService(item, language).name} — {servicePrice(item.price, language)}</option>)}</select><div className="date-time"><div><label htmlFor="day">{t.bookingDay}</label><input id="day" type="date" required value={day} onChange={e => setDay(e.target.value)} /></div><div><label htmlFor="time">{t.bookingTime}</label><input id="time" type="time" required value={time} onChange={e => setTime(e.target.value)} /></div></div><button type="submit" className="button-gold confirm-booking">{t.bookingConfirm} <ArrowUpRight size={18} /></button><p className="booking-note">{t.bookingNote1}<br />{t.bookingNote2}</p></form></Dialog.Content></Dialog.Portal></Dialog.Root>
  </motion.div>;
}
