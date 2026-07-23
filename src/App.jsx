import { useState, useEffect } from 'react'
import './index.css'

// ─── DATA ────────────────────────────────────────────────────────────────────

const SERVICES = [
  { id: 1, icon: '✂️', name: 'Coupe Homme', desc: 'Coupe précise et personnalisée selon votre style, avec finitions soignées.', price: 12 },
  { id: 2, icon: '👦', name: 'Coupe Enfant', desc: 'Coupe douce et adaptée pour les enfants, dans une ambiance bienveillante.', price: 10 },
  { id: 3, icon: '🪒', name: 'Barbe', desc: 'Taille et mise en forme de la barbe avec des produits de qualité.', price: 8 },
  { id: 4, icon: '💈', name: 'Coupe + Barbe', desc: 'Le pack complet : coupe de cheveux + taille de barbe, un look impeccable.', price: 20 },
  { id: 5, icon: '💆', name: 'Défrisage', desc: 'Traitement défrisage professionnel pour des cheveux lisses et soyeux.', price: 12 },
  { id: 6, icon: '✨', name: 'Lissage', desc: 'Lissage brésilien longue durée pour une chevelure parfaitement lisse.', price: 50 },
  { id: 7, icon: '💨', name: 'Brushing', desc: 'Brushing professionnel pour un volume et une brillance exceptionnels.', price: 10 },
  { id: 8, icon: '🎨', name: 'Couleur', desc: 'Coloration capillaire professionnelle avec des produits haut de gamme.', price: 40 },
]

const WHY_US = [
  { icon: '🏆', title: 'Barbiers Expérimentés', desc: 'Des professionnels qualifiés avec des années d\'expertise en coiffure et rasage traditionnel.' },
  { icon: '💎', title: 'Produits Premium', desc: 'Nous utilisons uniquement des produits de haute qualité pour prendre soin de vos cheveux.' },
  { icon: '🔧', title: 'Équipements Modernes', desc: 'Matériel professionnel et moderne pour un résultat précis et impeccable.' },
  { icon: '🧼', title: 'Hygiène Irréprochable', desc: 'Un salon propre et désinfecté après chaque client pour votre sécurité.' },
  { icon: '💰', title: 'Tarifs Abordables', desc: 'Des prestations de qualité premium à des prix accessibles pour tous.' },
  { icon: '⭐', title: 'Satisfaction Garantie', desc: 'Votre satisfaction est notre priorité. Vous repartez toujours satisfait.' },
]

const HOURS = [
  { day: 'Lundi',    open: 9*60,    close: 19*60 },
  { day: 'Mardi',    open: 9*60,    close: 19*60 },
  { day: 'Mercredi', open: 9*60,    close: 19*60 },
  { day: 'Jeudi',    open: 9*60,    close: 19*60 },
  { day: 'Vendredi', open: 9*60,    close: 19*60, pause: [12*60, 14*60] },
  { day: 'Samedi',   open: 9*60,    close: 19*60 },
  { day: 'Dimanche', open: 9*60,    close: 19*60 },
]

const GALLERY_PLACEHOLDERS = [
  { emoji: '✂️', label: 'Coupe de style', color: '#f0e8d0' },
  { emoji: '🪒', label: 'Rasage prestige', color: '#e8ddc0' },
  { emoji: '💈', label: 'Barbe & Style', color: '#f5edd8' },
  { emoji: '🏠', label: 'Notre salon', color: '#ede5cc' },
  { emoji: '✨', label: 'Soins capillaires', color: '#f0e8d0' },
  { emoji: '👔', label: 'Look Gentleman', color: '#e8ddc0' },
]

const SOCIAL_LINKS = [
  { name: 'Instagram', handle: '@gentleman_73200', href: 'https://www.instagram.com/gentleman_73200', emoji: '📸' },
  { name: 'TikTok', handle: '@gentleman_73200', href: 'https://www.tiktok.com/@gentleman_73200', emoji: '🎵' },
  { name: 'Snapchat', handle: 'gentleman_73200', href: 'https://www.snapchat.com/add/gentleman_73200', emoji: '👻' },
  { name: 'WhatsApp', handle: '+33 6 18 97 88 52', href: 'https://wa.me/33618978852', emoji: '💬' },
]

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useOpenStatus() {
  const getStatus = () => {
    const now = new Date()
    const jsDay = now.getDay()
    const dayIdx = jsDay === 0 ? 6 : jsDay - 1
    const mins = now.getHours() * 60 + now.getMinutes()
    const h = HOURS[dayIdx]
    if (!h.open) return { isOpen: false, dayIdx, mins }
    const inPause = h.pause && mins >= h.pause[0] && mins < h.pause[1]
    const isOpen = mins >= h.open && mins < h.close && !inPause
    return { isOpen, dayIdx, mins, h }
  }
  const [status, setStatus] = useState(getStatus)
  useEffect(() => {
    const t = setInterval(() => setStatus(getStatus()), 30000)
    return () => clearInterval(t)
  }, [])
  return status
}

function useFadeUp() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.15 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  const links = [
    { href: '#about', label: 'À Propos' },
    { href: '#services', label: 'Services & Tarifs' },
    { href: '#gallery', label: 'Galerie' },
    { href: '#contact', label: 'Contact & Carte' },
  ]
  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Navigation principale">
        <a href="#home" className="nav-logo" aria-label="Retour à l'accueil">
          <div className="nav-logo-icon" aria-hidden="true">🎩</div>
          <span>Gentlemen's<br /><em style={{fontSize:'0.8em', fontWeight:'400', fontStyle:'normal', color:'#C9A84C'}}>Barber Coiff</em></span>
        </a>
        <ul className="nav-links">
          {links.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          <li><a href="tel:+33618978852" className="nav-cta">📞 +33 6 18 97 88 52</a></li>
        </ul>
        <button
          className={`burger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Menu mobile"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} role="menu">
        {links.map(l => (
          <a key={l.href} href={l.href} role="menuitem" onClick={() => setMenuOpen(false)}>{l.label}</a>
        ))}
        <a href="tel:+33618978852" role="menuitem" onClick={() => setMenuOpen(false)} style={{color:'var(--gold)',fontWeight:'700'}}>📞 +33 6 18 97 88 52</a>
      </div>
    </>
  )
}

function StatusBar({ status }) {
  const { isOpen, h } = status
  const label = isOpen
    ? `Actuellement OUVERT — Fermeture à ${Math.floor(h.close / 60)}h${String(h.close % 60).padStart(2,'0')}`
    : `Actuellement FERMÉ`
  return (
    <div className="status-bar" role="status" aria-live="polite">
      <span className={`status-badge ${isOpen ? 'open' : 'closed'}`}>
        <span className={`status-dot ${isOpen ? 'open' : 'closed'}`} aria-hidden="true" />
        {isOpen ? 'Ouvert' : 'Fermé'}
      </span>
      <span>{label}</span>
      <span style={{color:'rgba(255,255,255,0.5)'}}>•</span>
      <span style={{color:'rgba(255,255,255,0.7)'}}>📍 8 place Antoine Borrel, 73200 Albertville</span>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="hero" aria-label="Accueil">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-badge" aria-label="Badge premium">
          <span>🎩</span>
          <span>Barbier Premium · Albertville</span>
        </div>
        <h1>
          Gentlemen's<br />
          <span>Barber Coiff</span>
        </h1>
        <p>L'art de la coiffure et du rasage traditionnel. Un savoir-faire d'exception au cœur d'Albertville, pour les hommes qui aiment le style.</p>
        <div className="hero-actions">
          <a href="tel:+33618978852" className="btn-primary">📞 +33 6 18 97 88 52</a>
          <a href="#services" className="btn-secondary">Voir nos Tarifs →</a>
        </div>
      </div>
      <div className="hero-stats" aria-label="Chiffres clés">
        <div className="hero-stat"><div className="hero-stat-num">500+</div><div className="hero-stat-label">Clients Satisfaits</div></div>
        <div className="hero-stat"><div className="hero-stat-num">5★</div><div className="hero-stat-label">Note Moyenne</div></div>
        <div className="hero-stat"><div className="hero-stat-num">8+</div><div className="hero-stat-label">Ans d'Expertise</div></div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="about-grid">
        <div className="about-image-wrap fade-up">
          <img
            src="/Photo.png7.jpg"
            alt="Salon Gentlemen's Barber Coiff Albertville"
            className="about-image"
            onError={e => {
              if (!e.target.dataset.tried1) {
                e.target.dataset.tried1 = 'true';
                e.target.src = '/Photo.png7';
              } else if (!e.target.dataset.tried2) {
                e.target.dataset.tried2 = 'true';
                e.target.src = '/Photo.png7.jpeg';
              }
            }}
          />
          <div className="about-badge-float" aria-label="8 ans d'expérience">
            <span className="num">8+</span>
            <div className="lbl">Ans d'Expérience</div>
          </div>
        </div>
        <div className="about-content fade-up">
          <p className="section-tag">Notre Histoire</p>
          <h2 id="about-heading">L'Excellence au Service du Style</h2>
          <div className="divider" style={{margin:'16px 0 20px'}} />
          <p>Bienvenue chez <strong>Gentlemen's Barber Coiff</strong>, votre salon de coiffure et de barbier haut de gamme situé au 8 place Antoine Borrel à Albertville. Depuis notre ouverture, nous avons su nous imposer comme une référence en matière de coupe et de rasage traditionnel en Savoie.</p>
          <p>Notre équipe de barbiers passionnés et expérimentés met tout son savoir-faire à votre service pour vous offrir une expérience unique. Que vous soyez amateur de coupes classiques ou de styles modernes, nous avons la compétence pour sublimer votre look.</p>
          <div className="about-features" role="list">
            {[
              { icon: '🏆', text: 'Barbiers professionnels certifiés avec des années d\'expérience' },
              { icon: '💎', text: 'Produits de qualité premium sélectionnés avec soin' },
              { icon: '🤝', text: 'Service personnalisé et à l\'écoute de vos besoins' },
            ].map((f, i) => (
              <div key={i} className="about-feature" role="listitem">
                <div className="about-feature-icon" aria-hidden="true">{f.icon}</div>
                <span className="about-feature-text">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const [selected, setSelected] = useState([])
  const total = selected.reduce((sum, id) => sum + (SERVICES.find(s => s.id === id)?.price || 0), 0)
  const toggleService = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])

  return (
    <section id="services" className="section section-alt" aria-labelledby="services-heading">
      <div className="section-header fade-up">
        <p className="section-tag">Nos Prestations</p>
        <h2 id="services-heading">Services & Tarifs</h2>
        <p>Des prestations de qualité à des prix accessibles pour tous les styles.</p>
        <div className="divider" />
      </div>

      <div className="services-grid" style={{marginBottom: '64px'}}>
        {SERVICES.map((s, i) => (
          <article key={s.id} className="service-card fade-up" style={{animationDelay:`${i*0.07}s`}} aria-label={`Service: ${s.name}`}>
            <div className="service-icon" aria-hidden="true">{s.icon}</div>
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
            <div className="service-price" aria-label={`Prix: ${s.price} euros`}>{s.price}€</div>
          </article>
        ))}
      </div>

      <div className="section-header fade-up" style={{marginBottom:'32px'}}>
        <p className="section-tag">Calculateur</p>
        <h2 style={{fontSize:'1.8rem'}}>Estimez Votre Prestation</h2>
        <p>Cochez les services souhaités pour calculer le montant total.</p>
      </div>
      <div className="price-table-wrap fade-up" aria-label="Calculateur de tarifs">
        <div className="price-table-header">
          <h3>LISTE DES TARIFS</h3>
        </div>
        {SERVICES.map(s => (
          <div
            key={s.id}
            className={`price-row${selected.includes(s.id) ? ' selected' : ''}`}
            onClick={() => toggleService(s.id)}
          >
            <label htmlFor={`svc-${s.id}`}>
              <input
                type="checkbox"
                id={`svc-${s.id}`}
                checked={selected.includes(s.id)}
                onChange={() => toggleService(s.id)}
                onClick={e => e.stopPropagation()}
                aria-label={`Sélectionner ${s.name} - ${s.price}€`}
              />
              <span className="price-name">{s.icon} {s.name}</span>
            </label>
            <span className="price-amount">{s.price}€</span>
          </div>
        ))}
        <div className="price-total-bar" aria-live="polite" aria-label={`Total estimé: ${total} euros`}>
          <span className="price-total-label">
            {selected.length === 0 ? 'Sélectionnez vos services ci-dessus' : `${selected.length} service(s) sélectionné(s)`}
          </span>
          <span className="price-total-value">{total > 0 ? `${total}€` : '—'}</span>
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="section" aria-labelledby="why-heading">
      <div className="section-header fade-up">
        <p className="section-tag">Nos Atouts</p>
        <h2 id="why-heading">Pourquoi Nous Choisir ?</h2>
        <p>Chez Gentlemen's Barber Coiff, nous nous engageons à offrir le meilleur à chaque visite.</p>
        <div className="divider" />
      </div>
      <div className="why-grid">
        {WHY_US.map((w, i) => (
          <article key={i} className="why-card fade-up" style={{animationDelay:`${i*0.08}s`}} aria-label={w.title}>
            <div className="why-icon" aria-hidden="true">{w.icon}</div>
            <h3>{w.title}</h3>
            <p>{w.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery" className="section section-alt" aria-labelledby="gallery-heading">
      <div className="section-header fade-up">
        <p className="section-tag">Notre Galerie</p>
        <h2 id="gallery-heading">Nos Réalisations</h2>
        <p>Découvrez nos coupes, rasages et soins capillaires en images.</p>
        <div className="divider" />
      </div>
      <div className="gallery-grid">
        {GALLERY_PLACEHOLDERS.map((item, i) => (
          <div
            key={i}
            className="gallery-item fade-up"
            style={{animationDelay:`${i*0.1}s`}}
            role="img"
            aria-label={item.label}
          >
            <img
              src={`/PHOTO.png${i+1}.jpeg`}
              alt={item.label}
              onError={e => {
                if (!e.target.dataset.triedRaw) {
                  e.target.dataset.triedRaw = 'true';
                  e.target.src = `/PHOTO.png${i+1}`;
                } else if (!e.target.dataset.triedJpg) {
                  e.target.dataset.triedJpg = 'true';
                  e.target.src = `/PHOTO.png${i+1}.jpg`;
                } else {
                  e.target.style.display = 'none';
                  if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                }
              }}
            />
            <div className="gallery-placeholder" style={{background: item.color, display:'none'}} aria-hidden="true">
              {item.emoji}
            </div>
            <div className="gallery-overlay" aria-hidden="true">🔍</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact({ status }) {
  const { dayIdx } = status
  const todayIdx = dayIdx

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="section-header fade-up">
        <p className="section-tag">Nous Trouver</p>
        <h2 id="contact-heading">Informations & Localisation Live</h2>
        <p>Venez nous rendre visite à Albertville ou contactez-nous directement sur nos réseaux.</p>
        <div className="divider" />
      </div>

      {/* Live Map Embed First */}
      <div className="live-map-wrap fade-up" style={{marginBottom: '48px'}}>
        <div className="live-map-header">
          <span>📍 Localisation Live — Salon Gentlemen's Barber Coiff</span>
          <a
            href="https://maps.google.com/?q=8+place+Antoine+Borrel+73200+Albertville"
            target="_blank"
            rel="noopener noreferrer"
            className="map-badge-btn"
          >
            Ouvrir dans Google Maps ↗
          </a>
        </div>
        <div className="map-iframe-container">
          <iframe
            title="Localisation Live Gentlemen Barber Coiff Albertville"
            src="https://maps.google.com/maps?q=8%20place%20Antoine%20borrel%2073200%20albertville&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="380"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="info-grid">
        {/* Contact info */}
        <div className="info-card fade-up" role="complementary" aria-label="Coordonnées du salon">
          <div className="info-card-header">
            <h3>📍 COORDONNÉES & CONTACT</h3>
          </div>
          <div className="info-card-body">
            <div className="info-item">
              <span className="info-icon" aria-hidden="true">📍</span>
              <div>
                <div className="info-label">Adresse</div>
                <div className="info-value"><strong>8 place Antoine Borrel</strong><br />73200 Albertville, France</div>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon" aria-hidden="true">📞</span>
              <div>
                <div className="info-label">Téléphone Direct</div>
                <div className="info-value">
                  <a href="tel:0618978852" style={{fontSize:'1.1rem', fontWeight:'700', color:'var(--gold-dark)'}}>+33 6 18 97 88 52</a>
                </div>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon" aria-hidden="true">✉️</span>
              <div>
                <div className="info-label">Email</div>
                <div className="info-value">
                  <a href="mailto:gentlemens@orange.fr" style={{fontWeight:'600'}}>gentlemens@orange.fr</a>
                </div>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon" aria-hidden="true">💬</span>
              <div>
                <div className="info-label">Nos Réseaux (gentleman_73200)</div>
                <div className="social-badge-grid" style={{marginTop:'8px'}}>
                  {SOCIAL_LINKS.map(s => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="social-chip">
                      <span>{s.emoji}</span>
                      <span><strong>{s.name}</strong>: {s.handle}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hours */}
        <div className="info-card fade-up" role="complementary" aria-label="Horaires d'ouverture">
          <div className="info-card-header">
            <h3>🕐 HORAIRES D'OUVERTURE</h3>
          </div>
          <div className="info-card-body">
            <div className="hours-table" role="table" aria-label="Tableau des horaires">
              {HOURS.map((h, i) => (
                <div
                  key={i}
                  className={`hour-row${i === todayIdx ? ' today' : ''}`}
                  role="row"
                  aria-label={`${h.day}: ${h.open ? `${Math.floor(h.open/60)}h00 - ${Math.floor(h.close/60)}h00${h.pause ? ` (pause ${Math.floor(h.pause[0]/60)}h00-${Math.floor(h.pause[1]/60)}h00)` : ''}` : 'Fermé'}`}
                >
                  <span className="hour-day">
                    {i === todayIdx ? '▶ ' : ''}{h.day}
                  </span>
                  <span className={`hour-time${!h.open ? ' closed' : ''}`}>
                    {h.open
                      ? `${String(Math.floor(h.open/60)).padStart(2,'0')}h00 – ${String(Math.floor(h.close/60)).padStart(2,'0')}h00${h.pause ? ` (pause ${Math.floor(h.pause[0]/60)}h-${Math.floor(h.pause[1]/60)}h)` : ''}`
                      : 'Fermé'}
                  </span>
                </div>
              ))}
            </div>
            <p style={{marginTop:'16px', fontSize:'0.8rem', color:'var(--grey-light)', lineHeight:'1.6'}}>
              * Sur place sans réservation. Appel direct au <a href="tel:0618978852" style={{color:'var(--gold-dark)', fontWeight:'600'}}>+33 6 18 97 88 52</a> pour tout renseignement.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer role="contentinfo">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>Gentlemen's Barber Coiff</h3>
          <p>L'art de la coiffure et du rasage traditionnel au cœur d'Albertville. Votre style, notre passion.</p>
          <div className="social-row" style={{marginTop:'24px'}} role="list" aria-label="Réseaux sociaux">
            {SOCIAL_LINKS.map(s => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                role="listitem"
                aria-label={s.name}
                title={`${s.name}: ${s.handle}`}
              >
                {s.emoji}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links">
            {[
              { href: '#home', label: 'Accueil' },
              { href: '#about', label: 'À Propos' },
              { href: '#services', label: 'Services & Tarifs' },
              { href: '#gallery', label: 'Galerie' },
              { href: '#contact', label: 'Localisation & Contact' },
            ].map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Infos Pratiques</h4>
          <ul className="footer-links">
            <li><a href="#contact">📍 8 place Antoine Borrel</a></li>
            <li><a href="#contact">73200 Albertville</a></li>
            <li><a href="tel:+33618978852" style={{color:'var(--gold-light)', fontWeight:'700'}}>📞 +33 6 18 97 88 52</a></li>
            <li><a href="mailto:gentlemens@orange.fr">✉️ gentlemens@orange.fr</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Gentlemen's Barber Coiff · 8 place Antoine Borrel, 73200 Albertville</p>
        <ul className="footer-bottom-links">
          <li><a href="#home">Accueil</a></li>
          <li><a href="#services">Tarifs</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </footer>
  )
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const status = useOpenStatus()
  useFadeUp()

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <StatusBar status={status} />
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Gallery />
        <Contact status={status} />
      </main>
      <Footer />
    </>
  )
}
