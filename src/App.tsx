import { useEffect, useRef } from 'react'
import './App.css'

const SKOOL_URL = 'https://www.skool.com/the-teacher-economy-1351'
const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const steps = [
  {
    num: '01',
    title: 'Package your subject',
    body: 'Turn what you already teach into an online offer students will pay for.',
  },
  {
    num: '02',
    title: 'Find students',
    body: 'Know where international students look — and how to pitch them with clarity.',
  },
  {
    num: '03',
    title: 'Get paid in dollars',
    body: 'Price in USD with confidence and receive payments the right way.',
    accent: true,
  },
]

const learn = [
  'Build an online tutoring offer',
  'Price confidently in dollars',
  'Teach online like a pro',
  'Find students & clients worldwide',
  'Get paid reliably across borders',
  'Grow from 1 student to steady income',
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.2 6.2L4.7 8.7L9.8 3.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const nodes = Array.from(root.querySelectorAll('.reveal'))
    const show = (el: Element) => el.classList.add('is-in')

    // Hero is already on screen — reveal immediately so the first paint isn't blank.
    nodes
      .filter((node) => node.closest('.hero'))
      .forEach(show)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    nodes
      .filter((node) => !node.closest('.hero'))
      .forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [])

  return ref
}

export default function App() {
  const siteRef = useReveal()

  return (
    <div className="site" ref={siteRef}>
      <header className="nav">
        <div className="shell nav-inner">
          <a className="brand-lockup" href="#top" aria-label="The Teacher Economy home">
            <img src={asset('brand/te-mark-on-dark.svg')} alt="" width={40} height={40} />
            <span className="brand-word">
              <span>The Teacher</span>
              <span>Economy</span>
            </span>
          </a>
          <a className="nav-cta" href={SKOOL_URL} target="_blank" rel="noreferrer">
            Join for $10/mo
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy reveal">
              <h1 className="hero-brand">
                The Teacher <span className="accent">Economy</span>
              </h1>
              <p className="hero-title">
                Your teaching is <em>worth more</em> than your salary.
              </p>
              <p className="hero-lede">
                Learn to tutor online, land international students, and get paid
                in dollars — without leaving the classroom.
              </p>
              <div className="cta-row">
                <a
                  className="btn-primary"
                  href={SKOOL_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Join The Teacher Economy
                  <ArrowIcon />
                </a>
                <span className="price-note">$10/month · Cancel anytime</span>
              </div>
            </div>

            <div className="hero-visual reveal reveal-delay-2" aria-hidden="true">
              <img
                className="hero-mark"
                src={asset('brand/te-mark-on-dark.svg')}
                alt=""
                width={420}
                height={420}
              />
            </div>
          </div>
          <div className="hero-rail" aria-hidden="true" />
        </section>

        <section className="section" id="how">
          <div className="shell">
            <div className="section-head reveal">
              <p className="section-kicker">How it works</p>
              <h2 className="section-title">
                From classroom to <em>global income</em>
              </h2>
              <p className="section-lede">Three steps. Real skills. No shortcuts.</p>
            </div>

            <div className="steps">
              {steps.map((step, i) => (
                <article
                  key={step.num}
                  className={`step reveal reveal-delay-${i + 1}${step.accent ? ' is-accent' : ''}`}
                >
                  <span className="step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  {step.accent ? <div className="step-bar" aria-hidden="true" /> : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="learn">
          <div className="shell">
            <div className="section-head reveal">
              <p className="section-kicker">Inside the community</p>
              <h2 className="section-title">What you’ll learn</h2>
              <p className="section-lede">
                Everything you need to go from classroom teacher to paid online
                tutor.
              </p>
            </div>

            <ul className="learn-list">
              {learn.map((item, i) => (
                <li key={item} className={`reveal reveal-delay-${(i % 3) + 1}`}>
                  <span className="check">
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="fit">
          <div className="shell">
            <div className="section-head reveal">
              <p className="section-kicker">Fit</p>
              <h2 className="section-title">Is this for you?</h2>
            </div>

            <div className="fit">
              <div className="fit-block fit-yes reveal">
                <h3>This is for you if</h3>
                <ul>
                  <li>
                    <span className="mark-yes" aria-hidden="true">
                      ✓
                    </span>
                    You teach — school, academy, or tutoring
                  </li>
                  <li>
                    <span className="mark-yes" aria-hidden="true">
                      ✓
                    </span>
                    You want income beyond your salary
                  </li>
                  <li>
                    <span className="mark-yes" aria-hidden="true">
                      ✓
                    </span>
                    You’ll put in real, consistent work
                  </li>
                </ul>
              </div>

              <div className="fit-block fit-no reveal reveal-delay-2">
                <h3>This is not</h3>
                <ul>
                  <li>
                    <span className="mark-no" aria-hidden="true">
                      ×
                    </span>
                    Get-rich-quick schemes
                  </li>
                  <li>
                    <span className="mark-no" aria-hidden="true">
                      ×
                    </span>
                    Overnight results
                  </li>
                  <li>
                    <span className="mark-no" aria-hidden="true">
                      ×
                    </span>
                    Passive-income hype
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="shell">
            <div className="founder reveal">
              <div className="founder-mark">
                <img src={asset('brand/te-mark-on-dark.svg')} alt="" width={48} height={48} />
              </div>
              <p>
                Run by <strong>Taimur Hassan</strong>, founder of Mehran Education
                System — years spent hiring, training, and working with teachers.
                Goal: your first paid online student in 30 days.
              </p>
            </div>
          </div>
        </section>

        <section className="join" id="join">
          <div className="shell">
            <img
              className="join-mark reveal"
              src={asset('brand/te-mark-on-dark.svg')}
              alt=""
              width={180}
              height={180}
            />
            <h2 className="reveal reveal-delay-1">
              Join The Teacher <em>Economy</em>
            </h2>
            <p className="reveal reveal-delay-2">
              Your teaching is <em>worth more</em> than your salary.
            </p>
            <a
              className="btn-primary reveal reveal-delay-3"
              href={SKOOL_URL}
              target="_blank"
              rel="noreferrer"
            >
              Join for $10/month
              <ArrowIcon />
            </a>
            <p className="join-note reveal reveal-delay-3">
              Private community · Cancel anytime
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <span>© {new Date().getFullYear()} The Teacher Economy</span>
          <a href={SKOOL_URL} target="_blank" rel="noreferrer">
            skool.com/the-teacher-economy-1351
          </a>
        </div>
      </footer>
    </div>
  )
}
