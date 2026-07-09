import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { ArrowUpRight, FolderKanban, LayoutDashboard, MonitorSmartphone, Shirt, Signpost, Sticker, SwatchBook, Type } from 'lucide-react'


const logoSrc = new URL('../imgs/obelisco.png', import.meta.url).href
const heroCoinSrc = new URL('../imgs/obelisco11.png', import.meta.url).href
const heroBgSrc = new URL('../imgs/fondo3.png', import.meta.url).href
const heroLines = [
  [{ text: 'HACEMOS'}, { text: 'REAL' }],
  [ { text: 'LO' }, { text: 'QUE' }, { text: 'IMAGINES' }]
]

const heroLinesMobile = [
  [{ text: 'HACEMOS' }],
  [{ text: 'REAL' }],
  [{ text: 'LO' }, { text: 'QUE' }],
  [{ text: 'IMAGINES' }],
]

const marqueeItems = [
  'AVISOS CORPORATIVOS',
  'LETREROS LUMINOSOS',
  'IMPRESIONES',
  'ROPA CORPORATIVA',
  'BRANDING',
  'DESARROLLO WEB',
]

const corporateItems = [
  {
    title: 'Avisos corporativos',
    text: 'Piezas para fachadas, recepciones y espacios comerciales con presencia clara.',
    icon: Signpost,
    span: 'md:col-span-2 md:row-span-2',
    href: '/servicios',
    bgImage: 'https://images.unsplash.com/photo-1762525984874-83d6ddf6a069?q=80&w=1135&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Impresiones',
    text: 'Material POP, tarjetas, menus, flyers y piezas listas para producir.',
    icon: Sticker,
    span: 'md:col-span-1',
    href: '/servicios',
    bgImage: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/d6db2f141989347.625eb87ab0e6c.png',
  },
  {
    title: 'Ropa',
    text: 'Uniformes, franelas y prendas de marca para equipos y eventos.',
    icon: Shirt,
    span: 'md:col-span-1',
    href: '/servicios',
    bgImage: 'https://images.unsplash.com/photo-1693580847464-ffdd57670827?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Letreros luminosos',
    text: 'Soluciones LED y luminosas para marcas que necesitan verse de dia y de noche.',
    icon: MonitorSmartphone,
    span: 'md:col-span-3',
    href: '/servicios',
    bgImage: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/3e1e73247286307.6a0eb02b4673d.png',
  },
]

const designItems = [
  {
    title: 'Branding',
    text: 'Identidad visual, tono, sistema y coherencia de marca.',
    icon: SwatchBook,
    span: 'md:col-span-2',
    href: '/servicios',
    bgImage: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/353cfd229056079.685da116a8008.jpg',
  },
  {
    title: 'Menu',
    text: 'Cartas y menus visuales pensados para vender mejor.',
    icon: Type,
    span: 'md:col-span-1',
    href: '/servicios',
    bgImage: 'https://images.unsplash.com/photo-1640663900615-7acfb86c8c47?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Web',
    text: 'Sitios de presentacion y paginas pensadas para captar clientes.',
    icon: FolderKanban,
    span: 'md:col-span-3',
    href: '/servicios',
    bgImage: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/78a7b5221842981.67db458fdb4d5.jpg',
  },
]

function InstagramIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="17.5"
        cy="6.5"
        r="1.2"
        fill="currentColor"
      />
    </svg>
  )
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      smoothTouch: false,
    })

    let frameId = 0

    const raf = (time) => {
      lenis.raf(time)
      frameId = window.requestAnimationFrame(raf)
    }

    frameId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  const path = window.location.pathname

  if (path === '/admin') {
  return <AdminPage />
}


if (path === '/servicios') {
  return <ServicesPage />
}

return <HomePage />
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 md:px-5 md:py-6">
        <a href="/" className="flex items-center gap-3">
          <img src={logoSrc} alt="Obelisco" className="h-8 w-auto object-contain" />
          <span className="text-sm font-bold uppercase tracking-[0.28em] text-white">Obelisco</span>
        </a>

        <nav className="flex items-center gap-2 text-xs text-white/70 md:gap-6 md:text-sm">
  <a href="/" className="transition-colors hover:text-white">
    Home
  </a>

  <a href="/servicios" className="transition-colors hover:text-white">
    Servicios
  </a>

  <a
    href="https://www.instagram.com/obelisco"
    target="_blank"
    rel="noreferrer"
    className="instagram-nav-button"
    aria-label="Instagram de Obelisco"
  >
    <InstagramIcon className="h-4 w-4 md:h-5 md:w-5" />
  </a>
</nav>
      </div>
    </header>
  )
}

function HomePage() {

  useEffect(() => {
  const elements = document.querySelectorAll('.reveal-service')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.25,
      rootMargin: '0px 0px -10% 0px',
    },
  )

  elements.forEach((element) => observer.observe(element))

  return () => observer.disconnect()
}, [])

  const heroRef = useRef(null)

  useEffect(() => {
  let rafId = 0

  const updateHeroAnimation = () => {
    const hero = heroRef.current
    if (!hero) return

    const rect = hero.getBoundingClientRect()
    const heroHeight = hero.offsetHeight || window.innerHeight

    const progress = Math.min(Math.max(-rect.top / heroHeight, 0), 1)

    const opacity = Math.max(1 - progress * 2.2, 0.18)
    const blur = progress * 18
    const scale = 1 - progress * 0.80

    

    hero.style.setProperty('--hero-opacity', String(opacity))
    hero.style.setProperty('--hero-blur', `${blur}px`)
    hero.style.setProperty('--hero-scale', String(scale))
  }

  const scheduleUpdate = () => {
    if (rafId) return

    rafId = window.requestAnimationFrame(() => {
      rafId = 0
      updateHeroAnimation()
    })
  }

  updateHeroAnimation()

  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId)

    window.removeEventListener('scroll', scheduleUpdate)
    window.removeEventListener('resize', scheduleUpdate)
  }
}, [])

useEffect(() => {
  const section = document.querySelector('.scroll-text-section')

  if (!section) return

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add('is-visible')
        observer.unobserve(section)
      }
    },
    {
      threshold: 0.35,
      rootMargin: '0px 0px -10% 0px',
    },
  )

  observer.observe(section)

  return () => {
    observer.disconnect()
  }
}, [])

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />

      <main>
        <section ref={heroRef} className="section-shell hero-scroll hero-bg-image"  style={{ backgroundImage: `url("${heroBgSrc}")` }}>
          <div className="hero-pin mx-auto flex w-full flex-col justify-start px-4 py-6 md:justify-center md:px-5 md:py-8 lg:py-10">
  <div className="hero-content-effect flex w-full flex-col justify-center gap-8">
    <div className="hero-coin" aria-hidden="true">
      <img src={heroCoinSrc} alt="" className="hero-coin-image" />
    </div>

    <div className="hero-title-wrap  w-full md:mt-14">

      {/* Desktop title */}
<h1 className="hero-title hero-title-desktop text-[clamp(3.35rem,9.5vw,12.5rem)] font-bold leading-[0.82] tracking-[-0.02em] text-white md:leading-[0.8] md:tracking-[-0.03em]">
  {heroLines.map((line, lineIndex) => (
    <span key={`desktop-line-${lineIndex}`} className="hero-line">
      {line.map((item, itemIndex) => (
        <span
          key={`desktop-${item.text}-${itemIndex}`}
          className="hero-word"
          style={{ animationDelay: `${(lineIndex * 2 + itemIndex) * 0.08}s` }}
        >
          {item.text}
        </span>
      ))}
    </span>
  ))}
</h1>

{/* Mobile title */}
<h1 className="hero-title hero-title-mobile text-[clamp(4.1rem,19vw,6.8rem)] font-bold leading-[0.90] tracking-[-0.045em] text-white">
  {heroLinesMobile.map((line, lineIndex) => (
    <span key={`mobile-line-${lineIndex}`} className="hero-line">
      {line.map((item, itemIndex) => (
        <span
          key={`mobile-${item.text}-${itemIndex}`}
          className="hero-word"
          style={{ animationDelay: `${(lineIndex * 2 + itemIndex) * 0.08}s` }}
        >
          {item.text}
        </span>
      ))}
    </span>
  ))}
</h1>

    </div>

    <div className="hero-side-card mx-auto w-full max-w-xl text-center mt-[80px]">
      <p className="text-xs uppercase tracking-[0.24em] text-white/40">- CONTACT NOW -</p>

      <h2 className="mt-1 text-1xl leading-tight tracking-[-0.04em] text-white md:text-l">
        EXPRESA TU IDEA Y LA HACEMOS REALIDAD
      </h2>

      <div className="mt-6 flex justify-center">
        <a href="https://wa.me/584147566319?text=Hola%2C%20quiero%20hablar%20sobre%20un%20proyecto" className="cta-button">
          Hablar del proyecto
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>

  </div>
</div>
        </section>
        

        <section className="creative-strip scroll-text-section">
  <div className="creative-strip-inner">
    <p>
      <span className="scroll-text-line scroll-text-from-right">
        Creative Studio
      </span>

      <span className="scroll-text-line scroll-text-from-left">
        →Make Identity.
      </span>
    </p>
  </div>
</section>

        <section className="section-shell content-section content-section-first py-0">
          <div className="marquee-shell">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <span key={`a-${item}-${index}`} className="marquee-item">
                  {item}
                </span>
              ))}
            </div>
            <div className="marquee-track" aria-hidden="true">
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <span key={`b-${item}-${index}`} className="marquee-item">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
            <div className="section-head">
              <h2 className="section-title">Servicios fisicos con presencia clara y estructura comercial.</h2>
            </div>

            <div className="bento-grid mt-8">
              {corporateItems.map((item) => (
                <BentoCard key={item.title} {...item} />
              ))}
            </div>
            
          </div>
        </section>

        <section className="section-shell content-section">
          <div className="mx-auto max-w-7xl px-5 py-16">
            <div className="section-head">
              <p className="section-kicker">Design</p>
              <h2 className="section-title">Una capa creativa que ordena la marca y la hace coherente.</h2>
            </div>

            <div className="bento-grid mt-8">
              {designItems.map((item) => (
                <BentoCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell content-section flex items-center justify-center py-16 md:py-12 md:py-0">
          <div className="relative z-10 w-full mx-auto max-w-7xl px-5">
            <article className="contact-card">
              <div>
                <p className="section-kicker">Contacto</p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-white md:text-5xl">
                  Presentanos tu idea.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/68">
                  Cuéntanos qué quieres construir y comenzamos a darle forma visual, física o digital.
                </p>
              </div>

              <a href="https://wa.me/584147566319?text=Hola%2C%20quiero%20hablar%20sobre%20un%20proyecto" className="cta-button">
                Hablar del proyecto
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}

function ServicesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />

      <main className="services-page">
        <section className="services-hero">
          <p className="section-kicker">Servicios</p>
          <h1>Diseñamos, producimos y damos forma visual a tu marca.</h1>
          <p>
            Desde piezas físicas hasta identidad, menús y sitios web. Todo pensado para que tu marca se vea clara, fuerte y coherente.
          </p>
        </section>

        <ServiceShowcase
          number="01"
          title="Avisos corporativos"
          description="Piezas para fachadas, recepciones y espacios comerciales con presencia clara."
          images={[
            'https://images.unsplash.com/photo-1762525984874-83d6ddf6a069?q=80&w=1200&auto=format&fit=crop',
            'https://mir-s3-cdn-cf.behance.net/project_modules/disp/3c9524247286307.6a0eb02a93555.png',
            'https://mir-s3-cdn-cf.behance.net/project_modules/fs/353cfd229056079.685da116a8008.jpg',
          ]}
        />

        <ServiceShowcase
          number="02"
          title="Desing Branding"
          description="Identidad visual, tono, sistema gráfico y coherencia para marcas que quieren verse profesionales."
          images={[
            'https://mir-s3-cdn-cf.behance.net/project_modules/fs/f5df60229056079.685d96729700b.jpg',
            'https://mir-s3-cdn-cf.behance.net/project_modules/fs/52081d229056079.685d96729595a.gif',
            'https://images.unsplash.com/photo-1711641066067-3c1d03492345?q=80&w=1200&auto=format&fit=crop',
            'https://mir-s3-cdn-cf.behance.net/project_modules/disp/728740252375761.6a4ece7d9c8df.png',
            'https://images.unsplash.com/photo-1693580847464-ffdd57670827?auto=format&fit=crop&w=1200&q=80',
            'https://mir-s3-cdn-cf.behance.net/project_modules/fs/18b1bc251126323.6a2fae09b9d5c.png',
          ]}
        />

        <ServiceShowcase
          number="03"
          title="Impresiones y Modelos 3D"
          description="Identidad visual, tono, sistema gráfico y coherencia para marcas que quieren verse profesionales."
          images={[
            'https://mir-s3-cdn-cf.behance.net/project_modules/fs/af2166223806697.6978dbeb3dad8.jpg',
            'https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/04f9a5252398061.6a4e6fdb56393.png',
            'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5f6f78229974507.68791ad746128.jpg',
            'https://mir-s3-cdn-cf.behance.net/project_modules/fs/d6db2f141989347.625eb87ab0e6c.png',
            'https://mir-s3-cdn-cf.behance.net/project_modules/disp/8259cc250881739.6a295dc1d80a9.png',
          ]}
        />

        <ServiceShowcase
          number="04"
          title="Desarrollo Wed & Apps"
          description="Identidad visual, tono, sistema gráfico y coherencia para marcas que quieren verse profesionales."
          images={[
            'https://i.pinimg.com/1200x/c7/96/56/c79656aae557de0f773c53ea2f131b67.jpg',
            'https://i.pinimg.com/1200x/05/bd/0a/05bd0a259d068918543c7fca472150ad.jpg',
            'https://i.pinimg.com/1200x/03/f8/59/03f859fb3c02d6a0a84a79a0585ee6ad.jpg',
          ]}
        />
        
          <section className="section-shell content-section flex items-center justify-center py-16 md:py-12 md:py-0">
          <div className="relative z-10 w-full mx-auto max-w-7xl px-5">
            <article className="contact-card">
              <div>
                <p className="section-kicker">Contacto</p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-white md:text-5xl">
                  Presentanos tu idea.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/68">
                  Cuéntanos qué quieres construir y comenzamos a darle forma visual, física o digital.
                </p>
              </div>

              <a href="https://wa.me/584147566319?text=Hola%2C%20quiero%20hablar%20sobre%20un%20proyecto" className="cta-button">
                Hablar del proyecto
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          </div>
        </section>
        
      </main>
    </div>
  )
}

function BentoCard({ title, text, icon: Icon, span, href, bgImage }) {
  return (
    <a href={href} className={`bento-card ${span}`}>
      <div className="bento-card-media" aria-hidden="true" style={{ backgroundImage: `url("${bgImage}")` }} />
      <div className="bento-card-overlay" aria-hidden="true" />
      <div className="icon-box bento-card-content">
        <Icon className="h-5 w-5" />
      </div>
      <div className="bento-card-content mt-16">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-[-0.04em] text-white">{title}</h3>
          <ArrowUpRight className="bento-arrow h-5 w-5 shrink-0 text-white/54" />
        </div>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/68">{text}</p>
      </div>
    </a>
  )
}


function ServiceShowcase({ number, title, description, images }) {
  const carouselRef = useRef(null)

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current
    if (!carousel) return

    const scrollAmount = carousel.clientWidth * 0.75

    carousel.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section className="service-showcase reveal-service">
      <div className="service-copy">
        <div>
          <p className="section-kicker">Servicio {number}</p>

          <h2>
            {title}
            <span> →</span>
          </h2>

          <p className='description-service'>{description}</p>
        </div>
      </div>

      <div className="service-carousel-wrap">
        <button
          type="button"
          className="carousel-button carousel-button-left"
          onClick={() => scrollCarousel('prev')}
          aria-label={`Ver imágenes anteriores de ${title}`}
        >
          ←
        </button>

        <div className="service-carousel" ref={carouselRef}>
          <div className="service-carousel-track">
            {images.map((image, index) => (
              <article className="service-image-card" key={`${title}-${index}`}>
                <img src={image} alt={`${title} ${index + 1}`} />
              </article>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="carousel-button carousel-button-right"
          onClick={() => scrollCarousel('next')}
          aria-label={`Ver más imágenes de ${title}`}
        >
          →
        </button>
      </div>
    </section>
  )
}

export default App
