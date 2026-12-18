import type { MouseEvent } from 'react'
import { Band, Closing, Footer, Grain, Header, Link, OrderCard, Page, ReadyCard, step } from '../site'

/* Content follows today's About us page on onosys.com (read 2026-12-18), reworded. */

const LEAD = 'Restaurant brands with many locations come to Onosys for a seamless guest journey and menus built for the people who order from them.'

const STORY =
  'Onosys is a pioneer in digital ordering. Brands like Pizza Ranch, Giordano’s, Mr. Hero, Boston Pizza and Jack’s Family Restaurants run on custom web ordering that we build with a high-touch approach, and we bring new clients on board faster than ever.'

/** Logo files are captures of onosys.com (public/home/trusted-N.png). */
const BRANDS = [
  { name: 'Pizza Ranch', file: 1 },
  { name: 'Giordano’s', file: 2 },
  { name: 'Mr. Hero', file: 0 },
  { name: 'Boston Pizza', file: 5 },
]

const LEADERS = [
  { name: 'Chris Anderle', role: 'CEO and President', photo: 'about_0' },
  { name: 'Ryan Younker', role: 'Chief Technology Officer', photo: 'about_2' },
]

const BOARD = [
  ['Dave Hoover', 'Board member and investor', 'Retired as CEO of Ball Corporation after 41 years, and as its Chairman in 2013.'],
  ['John Spiers', 'Board member and investor', 'Serial entrepreneur in Boulder, Colorado. Co-founder of LeftHand Networks.'],
  ['Robert Alpert', 'Board member and investor', 'Has led more than fifty industrial start-ups and business turnarounds.'],
  ['Todd Thomas', 'Board member and investor', 'Real estate developer and investor in Colorado and South Carolina.'],
  ['Chris Anderle', 'Board member', 'Over 30 years in public accounting, financial services and technology services.'],
  ['Steve Irish', 'Board member', 'Over 30 years in finance and private equity.'],
  ['Thomas Peterson', 'Board member', 'Non-Executive Chairman, Onosys LLC.'],
  ['Dan Wegiel', 'Board member', 'Operating partner at a private equity firm in Boston. Earlier at Panera Bread and Staples.'],
  ['Rick Lamy', 'Strategic advisor', 'Over 35 years in sales operations, most recently at Toast, earlier at MICROS and NCR.'],
]

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

/** Profile links are not known yet, so the LinkedIn links stay on the page. */
const noProfile = (event: MouseEvent) => event.preventDefault()

function FirstScreen() {
  return (
    <section className="band band--bottle first ab-first" id="top">
      <Grain />
      <div className="wrap">
        <Header ground="var(--bottle)" />
        <div className="ab-ring" data-reveal="pop" style={step(1)} aria-hidden="true" />
        <div className="ab-photo" data-reveal="pop" style={step(2)} role="img" aria-label="A team member carrying takeout boxes and bags" />
        <div className="ab-dot" data-reveal="pop" style={step(4)} aria-hidden="true" />
        <div className="float-card loc-card loc-card--a" data-reveal="pop" style={step(6)} aria-hidden="true">
          <div className="loc-brand">Pizza Ranch</div>
          <div className="float-title">200+ locations</div>
        </div>
        <div className="float-card loc-card loc-card--b" data-reveal="pop" style={step(8)} aria-hidden="true">
          <div className="loc-brand">Jefferson’s</div>
          <div className="float-title">37 locations</div>
        </div>
        <div className="first-copy ab-copy">
          <div className="eyebrow eyebrow--butter" data-reveal>
            About us
          </div>
          <h1 className="ab-title" data-reveal style={step(1)}>
            Pioneers in
            <br />
            <span className="is-butter">digital ordering.</span>
          </h1>
          <p className="lead lead--mint ab-lead" data-reveal style={step(2)}>
            {LEAD}
          </p>
          <div className="actions" data-reveal style={step(3)}>
            <Link className="btn btn--butter" to="/contact-us">
              Schedule a demo
            </Link>
            <Link className="btn btn--outline" to="/about-us#leadership">
              Meet the team
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <Band tone="paper" className="story">
      <div className="story-row">
        <div className="story-ring" data-reveal="pop">
          <div className="story-photo" role="img" aria-label="Hands holding a phone with an order on the screen" />
          <ReadyCard className="story-ready" time="6:35 PM" place="Pickup, Downtown" reveal="pop" style={step(4)} />
          <OrderCard className="story-order" reveal="pop" style={step(6)} />
          <div className="story-dot" aria-hidden="true" />
        </div>
        <div className="story-copy">
          <div className="eyebrow eyebrow--moss" data-reveal>
            About Onosys
          </div>
          <h2 className="display pg-h2 pg-h2--60" data-reveal style={step(1)}>
            Custom ordering, built with a high-touch approach.
          </h2>
          <p className="story-text" data-reveal style={step(2)}>
            {STORY}
          </p>
          <div className="story-brands" data-reveal style={step(3)}>
            <div className="eyebrow">Brands that run on Onosys</div>
            <div className="brand-row">
              {BRANDS.map((brand) => (
                <div className="brand-tile" key={brand.name}>
                  <img src={`/home/trusted-${brand.file}.png`} alt={brand.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Band>
  )
}

function Leadership() {
  return (
    <Band tone="white" className="pad-128" id="leadership">
      <h2 className="display pg-h2" data-reveal>
        Leadership
      </h2>
      <div className="leader-row">
        {LEADERS.map((leader, i) => (
          <article className="leader" key={leader.name} data-reveal style={step(i + 1)}>
            <div className="leader-photo" style={{ backgroundImage: `url(/pages/${leader.photo}.jpg)` }} role="img" aria-label={`Portrait of ${leader.name}`} />
            <div>
              <h3>{leader.name}</h3>
              <p>{leader.role}</p>
              <a className="text-link" href="#leadership" onClick={noProfile}>
                LinkedIn
              </a>
            </div>
          </article>
        ))}
      </div>
    </Band>
  )
}

function Board() {
  return (
    <Band tone="paper" className="pad-128">
      <h2 className="display pg-h2" data-reveal>
        Board members and advisors
      </h2>
      <div className="board-grid">
        {BOARD.map(([name, role, bio], i) => (
          <article className={`person person--${i % 3}`} key={name + role} data-reveal style={step(i % 3)}>
            <div className="person-initials" aria-hidden="true">
              {initials(name)}
            </div>
            <h3>{name}</h3>
            <div className="person-role">{role}</div>
            <p className="body">{bio}</p>
            <a className="text-link" href="#top" onClick={noProfile}>
              LinkedIn
            </a>
          </article>
        ))}
      </div>
    </Band>
  )
}

export function About() {
  return (
    <Page title="About us | Onosys">
      <FirstScreen />
      <main>
        <Story />
        <Leadership />
        <Board />
        <Closing
          tone="bottle"
          title="Work with people who know restaurants."
          text="See how Onosys would work for your brand and your locations."
          action={
            <Link className="btn btn--butter" to="/contact-us">
              Schedule a demo
            </Link>
          }
        />
      </main>
      <Footer />
    </Page>
  )
}
