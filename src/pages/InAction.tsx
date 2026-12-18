import { Badge, Band, Closing, Footer, Grain, Header, Link, MenuCard, Page, ReadyCard, Ticket, step } from '../site'

/* Brands, counts and sites follow today's Onosys in action page on onosys.com (read 2026-12-18).
   The pictures are captures of that page. The first screen uses the sample brand Fennel & Fire. */

const INTRO = 'See how leading restaurant brands use Onosys for online ordering that builds loyalty and growth.'

const CASES = [
  {
    name: 'Gabriel Pizza',
    photo: 'action_1',
    text: 'A Canadian pizza franchise serving Ontario and Quebec, with quick delivery and casual dining.',
    count: '40+ locations',
    region: 'Ontario and Quebec',
    site: 'order.gabrielpizza.com',
  },
  {
    name: 'Chop Stop',
    photo: 'action_2',
    text: 'A fast-casual chain of freshly chopped salads: signature salads, build-your-own, wraps and bowls.',
    count: '15 locations',
    region: 'United States',
    site: 'order.chopstop.com',
  },
  {
    name: 'Jefferson’s',
    photo: 'action_3',
    text: 'A family-friendly bar and grill known for hand-pattied burgers, fresh Gulf oysters and wings.',
    count: '37 locations',
    region: 'United States',
    site: 'order.jeffersons.com',
  },
  {
    name: 'Pizza Ranch',
    photo: 'action_4',
    text: 'A Midwestern fast-casual buffet chain that specializes in pizza and chicken.',
    count: '200+ locations',
    region: '14 states',
    site: 'order.pizzaranch.com',
  },
]

function FirstScreen() {
  return (
    <section className="band band--moss first ia-first" id="top">
      <Grain />
      <div className="wrap">
        <Header ground="var(--moss)" />
        <div className="ia-sun" data-reveal="pop" style={step(1)} aria-hidden="true" />
        <div className="ia-dot" data-reveal="pop" style={step(5)} aria-hidden="true" />
        <div className="ia-menu" data-reveal style={step(2)} aria-hidden="true">
          <MenuCard width={380} />
        </div>
        <div className="ia-ticket" data-reveal="drop" style={step(4)} aria-hidden="true">
          <Ticket width={260} />
        </div>
        <ReadyCard className="ia-ready" time="7:10 PM" place="Pickup, Elm Street" reveal="pop" style={step(7)} />
        <div className="first-copy ia-copy">
          <div className="eyebrow eyebrow--butter" data-reveal>
            Onosys in action
          </div>
          <h1 className="ia-title" data-reveal style={step(1)}>
            Onosys
            <br />
            <span className="is-butter">in action.</span>
          </h1>
          <p className="ia-lead" data-reveal style={step(2)}>
            {INTRO}
          </p>
          <div data-reveal style={step(3)}>
            <Link className="btn btn--butter" to="/contact-us">
              Schedule a demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Case({ item, flipped }: { item: (typeof CASES)[number]; flipped: boolean }) {
  return (
    <Band tone={flipped ? 'paper' : 'white'} className="case">
      <div className={flipped ? 'case-row is-flipped' : 'case-row'}>
        <div className="case-photo" data-reveal="pop">
          <div style={{ backgroundImage: `url(/pages/${item.photo}.jpg)` }} role="img" aria-label={`${item.name} logo and food`} />
        </div>
        <div className="case-copy">
          <div className="badges" data-reveal>
            <Badge>{item.count}</Badge>
            <Badge tone="oat">{item.region}</Badge>
          </div>
          <h2 className="display pg-h2 pg-h2--64" data-reveal style={step(1)}>
            {item.name}
          </h2>
          <p className="lead case-text" data-reveal style={step(2)}>
            {item.text}
          </p>
          <div className="case-action" data-reveal style={step(3)}>
            <a className="btn btn--moss" href={`https://${item.site}`} target="_blank" rel="noreferrer">
              Check it out
            </a>
            <p className="case-site">{item.site}</p>
          </div>
        </div>
      </div>
    </Band>
  )
}

export function InAction() {
  return (
    <Page title="Onosys in action | Onosys">
      <FirstScreen />
      <main>
        {CASES.map((item, i) => (
          <Case item={item} flipped={i % 2 === 1} key={item.name} />
        ))}
        <Closing
          tone="moss"
          title="Ready to transform your online ordering experience?"
          text="Tell us about your brand and we will show you Onosys with your menu."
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
