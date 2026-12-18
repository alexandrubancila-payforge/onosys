import { DemoForm, Footer, Header, Icon, type IconName, Link, Page, step } from '../site'

/* Phone and email follow today's Contact us page on onosys.com (read 2026-12-18).
   Today's page has no form; the demo form comes from the homepage. */

const LINES: { icon: IconName; label: string; value: string; note: string; href: string }[] = [
  { icon: 'phone', label: 'Call', value: '888.ONOSYS.NOW', note: '888.666.7976', href: 'tel:8886667976' },
  { icon: 'mail', label: 'Email', value: 'support@onosys.com', note: 'For questions and support', href: 'mailto:support@onosys.com' },
]

const MORE = [
  { title: 'Looking for work?', text: 'See our open roles, or email your resume to jobs@onosys.com.', link: 'See careers', to: '/careers', color: 'butter' },
  { title: 'Want to see it live?', text: 'Four brands and their ordering sites, built on Onosys.', link: 'See Onosys in action', to: '/onosys-in-action', color: 'apricot' },
  { title: 'Who are we?', text: 'Meet the leadership team and the board.', link: 'About us', to: '/about-us', color: 'mint' },
]

export function Contact() {
  return (
    <Page title="Contact us | Onosys">
      <div className="band band--paper ct-top" id="top">
        <div className="wrap">
          <Header ground="var(--paper)" light />
        </div>
      </div>
      <main>
        <section className="band band--paper ct-main">
          <div className="wrap">
            <div className="ct-card ct-card--moss" data-reveal="pop">
              <div className="ct-dot" aria-hidden="true" />
              <div className="ct-inner">
                <div className="eyebrow eyebrow--butter" data-reveal style={step(1)}>
                  Contact us
                </div>
                <h1 className="display display--80 on-dark" data-reveal style={step(2)}>
                  Talk to people who know restaurants.
                </h1>
                <p className="ct-lead" data-reveal style={step(3)}>
                  Call or write to us. For a demo, fill in the form and we will get back to you.
                </p>
                <div className="ct-lines">
                  {LINES.map((line, i) => (
                    <a className="ct-line" href={line.href} key={line.label} data-reveal style={step(i + 4)}>
                      <span className="ct-icon">
                        <Icon name={line.icon} color="var(--ink)" />
                      </span>
                      <span className="ct-label">{line.label}</span>
                      <span className="ct-value">{line.value}</span>
                      <span className="ct-note">{line.note}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="ct-card ct-card--white" data-reveal="pop" style={step(1)}>
              <h2 className="ct-form-title">Request a demo</h2>
              <p className="ct-form-lead">Tell us about your brand and we will show you Onosys with your menu.</p>
              <DemoForm className="demo-form--bare" reveal={false} />
            </div>
          </div>
        </section>
        <section className="band band--white ct-more">
          <div className="wrap">
            {MORE.map((item, i) => (
              <article className="ct-more-card" key={item.title} style={{ ...step(i), background: `var(--${item.color})` }} data-reveal>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <Link className="text-link text-link--ink" to={item.to}>
                  {item.link}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </Page>
  )
}
