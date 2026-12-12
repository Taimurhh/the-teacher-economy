import { useEffect, useRef } from 'react'
import './App.css'

const SKOOL_URL = 'https://www.skool.com/the-teacher-economy-1351'
const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const valueAreas = [
  {
    num: '01',
    title: 'Your offer',
    body: 'Measure whether your subject is packaged as an online tutoring offer students will actually pay for.',
  },
  {
    num: '02',
    title: 'Your pipeline',
    body: 'Improve where you find students, how you pitch them, and how you book the first paid trial.',
  },
  {
    num: '03',
    title: 'Your pricing',
    body: 'Get clear on dollar pricing and receiving payments — so income isn’t stuck in “maybe later.”',
    accent: true,
  },
]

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
            Start free trial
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
                Still stuck on a school salary — even though you already know how
                to <em>teach</em>?
              </p>
              <p className="hero-lede">
                Join the community and get a clear path to online tutoring income:
                offer, pipeline, and pricing — starting with your first paid
                student.
              </p>
              <div className="cta-row">
                <a
                  className="btn-primary"
                  href={SKOOL_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Start free trial
                  <ArrowIcon />
                </a>
                <span className="price-note">
                  Free to start · Under 2 minutes · Then $10/mo
                </span>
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

        <section className="section" id="value">
          <div className="shell">
            <div className="section-head reveal">
              <p className="section-kicker">What we measure</p>
              <h2 className="section-title">
                Three areas that decide tutoring <em>income</em>
              </h2>
              <p className="section-lede">
                Join so we can help you measure and improve exactly these three —
                nothing fluff, nothing vague.
              </p>
            </div>

            <div className="steps">
              {valueAreas.map((area, i) => (
                <article
                  key={area.num}
                  className={`step reveal reveal-delay-${i + 1}${area.accent ? ' is-accent' : ''}`}
                >
                  <span className="step-num">{area.num}</span>
                  <h3>{area.title}</h3>
                  <p>{area.body}</p>
                  {area.accent ? <div className="step-bar" aria-hidden="true" /> : null}
                </article>
              ))}
            </div>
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
                Built by <strong>Taimur Hassan</strong>, founder of Mehran
                Education System — years hiring, training, and working alongside
                teachers. Sharp goal inside:{' '}
                <strong>your first paid online student in 30 days</strong>.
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
              Ready to start earning from what you <em>teach</em>?
            </h2>
            <p className="reveal reveal-delay-2">
              Free trial. Under 2 minutes. Immediate next steps inside the
              community.
            </p>
            <a
              className="btn-primary reveal reveal-delay-3"
              href={SKOOL_URL}
              target="_blank"
              rel="noreferrer"
            >
              Start free trial
              <ArrowIcon />
            </a>
            <p className="join-note reveal reveal-delay-3">
              Then $10/month · Cancel anytime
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
