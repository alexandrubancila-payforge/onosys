import { Band, DemoForm, Footer, Grain, Header, Icon, type IconName, Link, MenuCard, OrderCard, Page, Pin, ReadyCard, Ticket, step } from './site'

/* ---------- content ---------- */

const SOLUTIONS = [
  {
    title: 'Online ordering',
    text: 'Your own branded ordering on web and mobile. Not a generic template with your logo on top.',
    link: 'See online ordering',
  },
  {
    title: 'Marketplace management',
    text: 'Menus, orders and reports for DoorDash, Uber Eats, Grubhub and Skip the Dishes, in one place.',
    link: 'See marketplaces',
  },
  {
    title: 'Call center',
    text: 'A web app for agents. Order history, favorites and saved cards, so a phone order takes a minute.',
    link: 'See the call center',
  },
]

const FEATURES: [IconName, string, string][] = [
  ['plug', 'Flexible integration', 'Works with the major POS, loyalty, payment, gift card, CRM, delivery and marketplace providers.'],
  ['swap', 'Adaptive ordering', 'Web, mobile, app and call center. Guests and teams order the way that suits them.'],
  ['bag', 'Fulfillment', 'Pickup, delivery, curbside and drive-through, each with your own rules. Catering too.'],
  ['gauge', 'Demand and capacity', 'Lead times and limits that follow the rush, so no kitchen gets buried.'],
  ['menu', 'Custom menus', 'Unlimited nested modifiers, sizes and layouts for your most complex items.'],
  ['map', 'Menus and locations', 'Update prices and menus for many locations at once. Schedule LTOs by time and day.'],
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

const NEWS = [
  { date: 'Sep 16, 2026', iso: '2026-09-16', title: 'Onosys expands its integration ecosystem', text: 'More POS, payment, loyalty, delivery, catering and gift card choices for brands with many locations.' },
  { date: 'Apr 20, 2026', iso: '2026-04-20', title: 'Chris Anderle promoted to CEO and President', text: 'Onosys enters its next stage of growth.' },
  { date: 'Feb 17, 2026', iso: '2026-02-17', title: 'New board members and a Strategic Advisory Council', text: 'Part of a wider relaunch of the business.' },
]

const TRUSTED = ["Jefferson's", 'Mr. Hero', "Rudy's", "Dion's", "Giordano's", 'Pizza Ranch', 'Boston Pizza', 'Chop Stop']
const TRUSTED_FILES = [4, 0, 3, 6, 2, 1, 5, 7]

/* ---------- product cards (sample brand: Fennel & Fire) ---------- */

function MarketCard() {
  const rows: [string, number, string, boolean?][] = [
    ['DoorDash', 18, 'Menu in sync'],
    ['Uber Eats', 12, 'Menu in sync'],
    ['Grubhub', 7, '2 items paused', true],
    ['Skip the Dishes', 3, 'Menu in sync'],
  ]
  return (
    <div className="market-card">
      <div className="card-head">
        <div className="card-title">Marketplaces</div>
        <div className="card-note">Today, 40 orders</div>
      </div>
      <div className="market-rows">
        {rows.map(([name, orders, status, paused]) => (
          <div className="market-row" key={name}>
            <b>{name}</b>
            <span className={paused ? 'status is-honey' : 'status'}>{status}</span>
            <b>{orders}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

function CallCard() {
  return (
    <div className="call-card">
      <div className="caller">
        <div className="caller-icon">
          <Icon name="phone" color="var(--bottle)" size={22} />
        </div>
        <div>
          <div className="caller-name">Returning guest</div>
          <div className="card-note">(555) 010-0142 · Harbor Road</div>
        </div>
      </div>
      <div className="last-order">
        <div className="card-note">Last order, May 25, 2026</div>
        <div className="strong-15">2 Pepperoni, 14 in · 1 Garlic knots</div>
      </div>
      <div className="call-actions">
        <span className="is-fill">Order again</span>
        <span className="is-line">New order</span>
      </div>
    </div>
  )
}

const STAGES = [<MenuCard />, <MarketCard />, <CallCard />]

/* ---------- sections ---------- */

function Hero() {
  return (
    <section className="band band--moss hero" id="top">
      <div className="wrap">
        <svg className="hero-rings" width="900" height="900" viewBox="0 0 900 900" aria-hidden="true">
          <circle cx="450" cy="450" r="450" fill="var(--moss-soft)" />
          <circle cx="450" cy="450" r="300" fill="var(--moss)" />
          <circle cx="450" cy="450" r="200" fill="var(--butter)" />
          <circle cx="716.4" cy="-41.9" r="150" fill="var(--moss)" />
          <circle cx="866.3" cy="108" r="150" fill="var(--moss)" />
          <circle cx="986.4" cy="288.5" r="150" fill="var(--moss)" />
        </svg>
        <Header ground="var(--moss)" />
        <div className="hero-row">
          <div className="hero-copy">
            <h1 className="display display--84 on-dark" data-reveal>
              Every order,
              <br />
              at every location.
            </h1>
            <p className="lead lead--mint" data-reveal style={step(1)}>Online ordering, marketplace management and a call center for restaurant brands with 10 to 1,500 locations.</p>
            <div className="actions" data-reveal style={step(2)}>
              <Link className="btn btn--butter" to="/#demo">
                Schedule a demo
              </Link>
              <Link className="btn btn--outline" to="/#solutions">
                See the solutions
              </Link>
            </div>
          </div>
          <div className="hero-product" aria-hidden="true">
            <MenuCard width={390} />
            <Ticket />
          </div>
        </div>
      </div>
    </section>
  )
}

function Trusted() {
  return (
    <Band tone="paper" className="trusted">
      <div className="trusted-label">Trusted by</div>
      <div className="trusted-row">
        {TRUSTED.map((brand, i) => (
          <div className="trusted-tile" key={brand} data-reveal="pop" style={step(i)}>
            <img src={`/home/trusted-${TRUSTED_FILES[i]}.png`} alt={brand} />
          </div>
        ))}
      </div>
    </Band>
  )
}

function Solutions() {
  return (
    <Band tone="paper" className="solutions" id="solutions">
      <h2 className="display" data-reveal>Three ways to order. One kitchen.</h2>
      <p className="lead" data-reveal style={step(1)}>Every order lands in the same place, whichever way the guest chose.</p>
      <div className="solution-row">
        {SOLUTIONS.map((solution, i) => (
          <article className="solution" key={solution.title} data-reveal style={step(i)}>
            <div className="solution-stage" aria-hidden="true">
              {STAGES[i]}
            </div>
            <div className="solution-body">
              <h3>{solution.title}</h3>
              <p className="body">{solution.text}</p>
              <Link className="text-link" to="/#demo">
                {solution.link}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Band>
  )
}

function Pizza() {
  return (
    <Band tone="bottle" className="pizza">
      <div className="soft-ring" style={{ left: 287, top: -405, width: 1500, height: 1500, borderWidth: 90, opacity: 0.225 }} />
      <div className="soft-ring" style={{ left: 447, top: -245, width: 1180, height: 1180, borderWidth: 70, opacity: 0.315 }} />
      <div className="soft-ring" style={{ left: 597, top: -95, width: 880, height: 880, borderWidth: 70, opacity: 0.45 }} />
      <Grain />
      <div className="pizza-copy" data-reveal>
        <h2 className="display display--80 on-dark">Onosys slices better.</h2>
        <p>Onosys is built for pizza and offers a comprehensive platform for managing pizza orders, delivery and menus, with a focus on customization, efficiency and flexibility.</p>
        <Link className="btn btn--butter" to="/#demo">
          See pizza ordering
        </Link>
      </div>
      <div className="pizza-plate" data-reveal="pop" style={step(1)} />
      <div className="pizza-photo" data-reveal="turn" style={step(2)} role="img" aria-label="A pepperoni pizza seen from above" />
      <ReadyCard className="float-card--ready" time="6:35 PM" place="Pickup, Downtown" reveal="pop" style={step(8)} />
      <OrderCard reveal="pop" style={step(5)} />
    </Band>
  )
}

function Features() {
  return (
    <Band tone="paper">
      <h2 className="display" data-reveal>What every location gets.</h2>
      <div className="feature-grid">
        {FEATURES.map(([icon, title, text], i) => (
          <article className="feature" key={title} data-reveal style={step(i)}>
            <div className="icon-badge">
              <Icon name={icon} color="var(--butter)" />
            </div>
            <h3>{title}</h3>
            <p className="body">{text}</p>
          </article>
        ))}
      </div>
    </Band>
  )
}

function People() {
  return (
    <Band tone="bottle" id="people">
      <div className="people-row">
        <div className="pin-photo" data-reveal="pop">
          <Pin size={460} color="var(--moss)" ground="var(--bottle)" eye="var(--white)" />
          <div role="img" aria-label="A team member carrying takeout bags" />
        </div>
        <div>
          <h2 className="display on-dark" data-reveal style={step(1)}>
            Great product.
            <br />
            Better people.
          </h2>
          <ul className="people-list">
            {PEOPLE.map((line, i) => (
              <li key={line} data-reveal style={step(i + 2)}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  )
}

function Reviews() {
  return (
    <Band tone="paper">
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
    </Band>
  )
}

function News() {
  return (
    <Band tone="oat" id="news">
      <div className="head-row" data-reveal>
        <h2 className="display">Latest news.</h2>
        <Link className="text-link" to="/#news">
          All articles
        </Link>
      </div>
      <div className="news-row">
        {NEWS.map((item, i) => (
          <article className="news" key={item.title} data-reveal style={step(i)}>
            <time dateTime={item.iso}>{item.date}</time>
            <h3>{item.title}</h3>
            <p className="body">{item.text}</p>
          </article>
        ))}
      </div>
    </Band>
  )
}

function Demo() {
  return (
    <Band tone="moss" id="demo">
      <div className="demo-row">
        <div className="demo-copy" data-reveal>
          <h2 className="display display--64 on-dark">See it with your own menu.</h2>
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
        <DemoForm style={step(1)} />
      </div>
    </Band>
  )
}

/* ---------- page ---------- */

export function Home() {
  return (
    <Page title="Onosys. Every order, at every location.">
      <Hero />
      <main>
        <Trusted />
        <Solutions />
        <Pizza />
        <Features />
        <People />
        <Reviews />
        <News />
        <Demo />
      </main>
      <Footer />
    </Page>
  )
}
