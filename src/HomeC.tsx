import './home-c.css'
import { DemoForm, Footer, Header, Icon, Link, Page, Pin, ReadyCard, step } from './site'

/* Homepage C, "editorial". Values follow the Figma copy 202:1099 (1440 wide). */

/* ---------- content ---------- */

// Left to right; Boston Pizza is the tile cut by the left edge.
const LOGOS: [name: string, file: number][] = [
  ['Boston Pizza', 5],
  ["Jefferson's", 4],
  ['Mr. Hero', 0],
  ["Rudy's", 3],
  ["Dion's", 6],
  ["Giordano's", 2],
  ['Chop Stop', 7],
]

const DOORS = [
  {
    title: 'Online ordering',
    text: 'Your own branded ordering on web and mobile. Not a generic template with your logo on top.',
    link: 'See online ordering',
    photo: 'hands',
    label: 'A guest ordering on a phone',
  },
  {
    title: 'Marketplace management',
    text: 'Menus, orders and reports for DoorDash, Uber Eats, Grubhub and Skip the Dishes, in one place.',
    link: 'See marketplaces',
    photo: 'courier',
    label: 'A courier on a scooter',
  },
  {
    title: 'Call center',
    text: 'A web app for agents. Order history, favorites and saved cards, so a phone order takes a minute.',
    link: 'See the call center',
    photo: 'agent',
    label: 'A call center agent with a headset',
  },
]

const PEOPLE = [
  'We work as part of your team, inside the systems you already use.',
  'Our leaders and developers have built for brands with 10 to 1,500 locations.',
  'A dedicated client success team with years in restaurant technology.',
  'A modern platform, made to grow with your brand.',
]

const REVIEWS = [
  { brand: 'Pizza Ranch', logo: 'review-pizza-ranch', height: 60, text: 'A record share of out-the-door orders came through online ordering on the first weekend.' },
  { brand: 'Chop Stop', logo: 'review-chop-stop', height: 40, text: 'Marketplace setup was trouble free. Menu and price changes are quick, and orders reach the POS at every location.' },
  { brand: 'Winking Lizard Tavern', logo: 'review-winking-lizard', height: 76, text: 'More guests order online instead of calling, and the restaurants get fewer calls about orders.' },
  { brand: 'Beggars Pizza', logo: 'review-beggars', height: 52, text: 'Moving from the old platform went smoothly, thanks to clear communication and personal attention.' },
]

const ARTICLES = [
  { tag: 'Product', date: 'Sep 16, 2026', iso: '2026-09-16', title: 'Onosys expands its integration ecosystem', text: 'More POS, payment, loyalty, delivery, catering and gift card choices for brands with many locations.' },
  { tag: 'Company', date: 'Apr 20, 2026', iso: '2026-04-20', title: 'Chris Anderle promoted to CEO and President', text: 'Onosys enters its next stage of growth.' },
  { tag: 'Company', date: 'Feb 17, 2026', iso: '2026-02-17', title: 'New board members and a Strategic Advisory Council', text: 'Part of a wider relaunch of the business.' },
]

/* ---------- blocks ---------- */

function Hero() {
  return (
    <section className="band band--bottle hc-hero" id="top">
      <div className="wrap">
        <Header ground="var(--bottle)" />
        <div className="hc-hero-body">
          <h1 className="hc-hero-title" aria-label="More than a vendor. Your ally in ordering.">
            <span className="hc-line" data-reveal>
              <span className="hc-word">More than</span>
              <span className="hc-pill hc-pill--server" aria-hidden="true" />
            </span>
            <span className="hc-line" data-reveal style={step(1)}>
              <span className="hc-word">a vendor.</span>
              <span className="hc-pill hc-pill--pizza" aria-hidden="true" />
              <span className="hc-word hc-butter">Your</span>
            </span>
            <span className="hc-line hc-line--last" data-reveal style={step(2)}>
              <span className="hc-word hc-butter">ally in ordering.</span>
              <span className="hc-pin" data-reveal="pop" style={step(6)} aria-hidden="true">
                <Pin size={132} color="var(--butter)" ground="var(--bottle)" dot="var(--butter)" />
              </span>
            </span>
          </h1>
          <div className="hc-hero-foot" data-reveal style={step(3)}>
            <p>Online ordering, marketplaces and a call center, run with you by people who know restaurants.</p>
            <div className="actions">
              <Link className="btn btn--butter" to="/#demo">
                Schedule a demo
              </Link>
              <Link className="btn btn--outline" to="/about-us">
                Meet the team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Trusted() {
  return (
    <section className="band band--paper hc-trusted" aria-label="Customers">
      <div className="wrap">
        <p className="hc-trusted-label" data-reveal>Brands that run their ordering on Onosys.</p>
        <ul className="hc-logos">
          {LOGOS.map(([name, file], i) => (
            <li className="hc-logo" key={name} data-reveal style={step(i)}>
              <img src={`/home/trusted-${file}.png`} alt={name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Doors() {
  return (
    <section className="band band--paper hc-doors" id="solutions">
      <div className="wrap">
        <h2 className="display hc-doors-title" data-reveal>
          Three doors.
          <br />
          One kitchen.
        </h2>
        <div className="hc-doors-list">
          {DOORS.map((door) => (
            <article className="hc-door" key={door.title}>
              <div className={`hc-door-photo hc-door-photo--${door.photo}`} role="img" aria-label={door.label} data-reveal="pop" />
              <div className="hc-door-copy" data-reveal style={step(1)}>
                <h3 className="display">{door.title}</h3>
                <p>{door.text}</p>
                <Link className="hc-link" to="/#solutions">
                  {door.link}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pizza() {
  return (
    <section className="band hc-pizza">
      <div className="wrap">
        <div className="hc-pizza-copy">
          <h2 className="display" data-reveal>
            Onosys
            <br />
            slices
            <br />
            better.
          </h2>
          <p data-reveal style={step(1)}>
            Onosys is built for pizza and offers a comprehensive platform for managing pizza orders, delivery and menus, with a focus on customization, efficiency and flexibility.
          </p>
          <div className="hc-pizza-link" data-reveal style={step(2)}>
            <Link className="hc-link hc-link--ink" to="/#solutions">
              See pizza ordering
            </Link>
          </div>
        </div>
        <div className="hc-pizza-sun" data-reveal="pop" style={step(1)} aria-hidden="true" />
        <div className="hc-pizza-arch" role="img" aria-label="A pizza coming out of a wood oven" data-reveal style={step(2)} />
        <ReadyCard time="6:35 PM" place="Pickup, Downtown" className="hc-pizza-ready" reveal="pop" style={step(5)} />
      </div>
    </section>
  )
}

/* Small product pictures, one per feature card. Sample data only. */

function Chips() {
  return (
    <div className="hc-chips">
      {['POS', 'Loyalty', 'Payments', 'Gift cards', 'CRM', 'Delivery', 'Marketplaces'].map((chip) => (
        <span className="hc-chip" key={chip}>
          {chip}
        </span>
      ))}
    </div>
  )
}

function Devices() {
  return (
    <div className="hc-devices">
      <span className="hc-device hc-device--web">
        <i />
      </span>
      <span className="hc-device hc-device--tablet">
        <i />
      </span>
      <span className="hc-device hc-device--phone">
        <i />
      </span>
    </div>
  )
}

function Fulfillment() {
  return (
    <div className="hc-fulfil">
      <div className="hc-segment">
        <span className="is-on">Pickup</span>
        <span>Delivery</span>
        <span>Curbside</span>
        <span>Drive-through</span>
      </div>
      <p className="status hc-status">Ready for pickup at 7:10 PM</p>
    </div>
  )
}

function Gauge() {
  return (
    <div className="hc-capacity">
      <div className="hc-gauge">
        <svg width="160" height="160" viewBox="0 0 160 160" aria-hidden="true">
          <path d="M34.75 125.26A64 64 0 1 1 125.25 125.26" fill="none" stroke="var(--white)" strokeWidth="16" strokeLinecap="round" />
          <path d="M34.75 125.26A64 64 0 1 1 143.84 84.47" fill="none" stroke="var(--moss)" strokeWidth="16" strokeLinecap="round" />
        </svg>
        <span className="hc-gauge-count">34</span>
        <span className="hc-gauge-label">of 40 orders</span>
      </div>
      <div>
        <div className="hc-lead-label">Lead time now</div>
        <div className="hc-lead-value">25 min</div>
      </div>
    </div>
  )
}

function Options() {
  return (
    <div className="hc-options">
      {[
        ['Size', '14 in'],
        ['Crust', 'Thin'],
        ['Left half', 'Pepperoni'],
      ].map(([label, value]) => (
        <div className="hc-option" key={label}>
          <span className="hc-radio" />
          <span className="hc-option-label">{label}</span>
          <span className="hc-option-value">{value}</span>
        </div>
      ))}
    </div>
  )
}

function Locations() {
  return (
    <div className="hc-locations">
      <div className="hc-pins">
        {['butter', 'butter', 'butter', 'butter', 'apricot'].map((tone, i) => (
          <Pin key={i} size={58} color={`var(--${tone})`} ground="var(--bottle)" dot={`var(--${tone})`} />
        ))}
      </div>
      <p>New prices live at 86 locations</p>
    </div>
  )
}

const FEATURES = [
  { tone: 'paper', art: <Chips />, title: 'Flexible integration', text: 'Works with the major POS, loyalty, payment, gift card, CRM, delivery and marketplace providers.' },
  { tone: 'butter', art: <Devices />, title: 'Adaptive ordering', text: 'Web, mobile, app and call center. Guests and teams order the way that suits them.' },
  { tone: 'mint', art: <Fulfillment />, title: 'Fulfillment', text: 'Pickup, delivery, curbside and drive-through, each with your own rules. Catering too.' },
  { tone: 'paper', art: <Gauge />, title: 'Demand and capacity', text: 'Lead times and limits that follow the rush, so no kitchen gets buried.' },
  { tone: 'apricot', art: <Options />, title: 'Custom menus', text: 'Unlimited nested modifiers, sizes and layouts for your most complex items.' },
  { tone: 'bottle', art: <Locations />, title: 'Menus and locations', text: 'Update prices and menus for many locations at once. Schedule LTOs by time and day.' },
]

function Features() {
  return (
    <section className="band band--moss hc-features">
      <div className="wrap">
        <div className="hc-features-head">
          <h2 className="display on-dark" data-reveal>
            What every
            <br />
            location gets.
          </h2>
          <p data-reveal style={step(1)}>
            Six things that come with the platform, at one location or at 1,500.
          </p>
        </div>
        <div className="hc-feature-grid">
          {FEATURES.map((feature, i) => (
            <article className={`hc-feature hc-feature--${feature.tone}`} key={feature.title} data-reveal style={step(i)}>
              <div className="hc-feature-art" aria-hidden="true">
                {feature.art}
              </div>
              <div className="hc-feature-text">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function People() {
  return (
    <section className="band band--paper hc-people" id="people">
      <div className="wrap">
        <div className="hc-people-copy">
          <h2 className="display" data-reveal>
            Great product.
            <br />
            Better people.
          </h2>
          <ul className="hc-people-list">
            {PEOPLE.map((line, i) => (
              <li key={line} data-reveal style={step(i + 1)}>
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="hc-people-photo" role="img" aria-label="A team member carrying takeout bags" data-reveal="pop" style={step(1)} />
      </div>
    </section>
  )
}

/* The reviews block is Home A's, on oat. */
function Reviews() {
  return (
    <section className="band band--oat hc-reviews">
      <div className="wrap">
        <div className="head-row" data-reveal>
          <h2 className="display">What brands say.</h2>
          <div className="arrows">
            <button className="arrow" type="button" aria-label="Previous reviews">
              <Icon name="previous" />
            </button>
            <button className="arrow arrow--fill" type="button" aria-label="Next reviews">
              <Icon name="next" />
            </button>
          </div>
        </div>
        <div className="review-row">
          {REVIEWS.map((review, i) => (
            <figure className="review" key={review.brand} data-reveal style={step(i)}>
              <div className="review-logo">
                <img src={`/home/${review.logo}.png`} alt="" style={{ height: review.height }} />
              </div>
              <blockquote>{review.text}</blockquote>
              <figcaption>{review.brand}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Articles() {
  return (
    <section className="band band--paper hc-news" id="news">
      <div className="wrap">
        <div className="hc-news-head" data-reveal>
          <h2 className="display display--64">Latest articles.</h2>
          <Link className="hc-link" to="/#news">
            All articles
          </Link>
        </div>
        <div className="hc-news-grid">
          {ARTICLES.map((article, i) => (
            <article className="hc-article" key={article.title} data-reveal style={step(i)}>
              <div className={`hc-cover hc-cover--${i}`} aria-hidden="true">
                {i === 1 && (
                  <>
                    <i className="hc-disc hc-disc--bottle" style={{ left: -60, top: 60, width: 300 }} />
                    <i className="hc-disc hc-disc--butter" style={{ left: 264, top: 120, width: 240 }} />
                  </>
                )}
                {i === 2 && (
                  <>
                    <i className="hc-disc hc-disc--moss" style={{ left: 60, top: 110, width: 110 }} />
                    <i className="hc-disc hc-disc--bottle" style={{ left: 188, top: 70, width: 150 }} />
                    <i className="hc-disc hc-disc--moss" style={{ left: 356, top: 110, width: 110 }} />
                  </>
                )}
              </div>
              <div className="hc-article-body">
                <div className="hc-article-meta">
                  <span className="hc-tag">{article.tag}</span>
                  <time dateTime={article.iso}>{article.date}</time>
                </div>
                <h3>{article.title}</h3>
                <p>{article.text}</p>
                <Link className="hc-link" to="/#news">
                  Read article
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Demo() {
  return (
    <section className="band band--bottle hc-demo" id="demo">
      <div className="wrap">
        <h2 className="display" data-reveal>
          Let’s talk.
        </h2>
        <div className="hc-demo-row">
          <div className="hc-demo-copy" data-reveal style={step(1)}>
            <p>Tell us about your brand. We will show you Onosys set up for it.</p>
            <div className="contact">
              <a href="tel:8886667976">
                <Icon name="phone" color="var(--butter)" />
                888.ONOSYS.NOW
              </a>
              <a href="mailto:support@onosys.com">
                <Icon name="mail" color="var(--butter)" />
                support@onosys.com
              </a>
            </div>
          </div>
          <DemoForm className="hc-form" style={step(2)} />
        </div>
      </div>
    </section>
  )
}

/* ---------- page ---------- */

export function HomeC() {
  return (
    <Page title="Onosys. Every order, at every location.">
      <Hero />
      <main>
        <Trusted />
        <Doors />
        <Pizza />
        <Features />
        <People />
        <Reviews />
        <Articles />
        <Demo />
      </main>
      <Footer />
    </Page>
  )
}
