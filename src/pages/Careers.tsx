import { useState } from 'react'
import { Badge, Band, Closing, Footer, Grain, Header, Icon, type IconName, Link, Page, step } from '../site'

/* The frontend role and the perks follow today's Careers page on onosys.com (read 2026-12-18), reworded.
   "Client success manager" (added in Figma) and "Customer support specialist" (code only, for now) are
   sample roles; neither is on today's site. */

const PERKS: [IconName, string, string, string][] = [
  ['map', 'Fully remote', 'The whole team works remotely.', 'butter'],
  ['gauge', 'Flexible schedule', 'Plan your day around your work and your life.', 'apricot'],
  ['bag', 'Health benefits and 401k', 'For every full-time role.', 'mint'],
  ['swap', 'Casual dress code', 'Come as you are.', 'butter'],
]

const APPLY = [
  ['Salary', 'Competitive, based on experience'],
  ['Benefits', 'Health benefits and 401k'],
  ['How to apply', 'Send your resume and cover letter to jobs@onosys.com'],
]

type Role = {
  title: string
  team: string
  summary: string
  lists?: [string, string[]][]
}

const ROLES: Role[] = [
  {
    title: 'Senior or mid-level frontend developer',
    team: 'Development',
    summary:
      'Join the development team to improve the platform, build new features and designs, and help the company reach its goals. We value self-motivation, teamwork, fast learning and creative problem solving.',
    lists: [
      [
        'What you will do',
        [
          'Work on our web apps with JavaScript, TypeScript, CSS and SASS.',
          'Help design and build new platform features.',
          'Take part in the full product life cycle, from stories to QA and release.',
          'Support the team with code reviews, mentoring and shared knowledge.',
          'Solve problems together with the wider company and clients.',
        ],
      ],
      [
        'What you need',
        [
          '7+ years building web applications as a frontend developer.',
          'Experience on a complex enterprise platform.',
          'Expert JavaScript and TypeScript, design patterns and modern frameworks.',
          'Deep knowledge of CSS and SASS.',
          'A user-centric approach and clear communication with non-technical people.',
        ],
      ],
      [
        'Nice to have',
        [
          'C#, APIs, Azure, Node.js, SQL or Mongo.',
          'Ecommerce or restaurant industry experience.',
          'Hybrid native apps with Cordova.',
          'Design frameworks such as Bootstrap or Vuetify.',
          'A wish to lead and mentor.',
        ],
      ],
    ],
  },
  {
    title: 'Client success manager',
    team: 'Client success',
    summary:
      'Help restaurant brands launch and run their ordering with Onosys: onboarding, menu setup, training and day-to-day support for their locations.',
  },
  {
    title: 'Customer support specialist',
    team: 'Support',
    summary:
      'Be the first answer for restaurant brands and their locations, by phone and email: solve ordering and menu questions, follow each issue to the end, and bring what you hear back to the product team.',
  },
]

/** Round shapes along the bottom edge of the first screen. Three of them carry the perks. */
type Shape =
  | { kind: 'stack'; dot: string; size: number; dome: string }
  | { kind: 'circle'; color: string; text: string }
  | { kind: 'quarter'; color: string; side: 'left' | 'right' }
  | { kind: 'ring'; color: string }

const SHAPES: Shape[] = [
  { kind: 'stack', dot: 'apricot', size: 23.52, dome: 'moss' },
  { kind: 'circle', color: 'butter', text: 'Fully remote' },
  { kind: 'quarter', color: 'apricot', side: 'left' },
  { kind: 'ring', color: 'mint' },
  { kind: 'circle', color: 'paper', text: 'Flexible schedule' },
  { kind: 'stack', dot: 'butter', size: 36.96, dome: 'moss' },
  { kind: 'quarter', color: 'moss', side: 'right' },
  { kind: 'circle', color: 'apricot', text: 'Health benefits and 401k' },
  { kind: 'stack', dot: 'mint', size: 23.52, dome: 'butter' },
]

function ShapeBand() {
  return (
    <div className="cr-band" aria-hidden="true">
      {SHAPES.map((shape, i) => {
        const motion = { 'data-reveal': 'surface', style: step(i) }
        switch (shape.kind) {
          case 'stack':
            return (
              <div className="cr-stack" key={i} {...motion}>
                <div className="cr-small" style={{ width: shape.size, height: shape.size, background: `var(--${shape.dot})` }} />
                <div className="cr-dome" style={{ background: `var(--${shape.dome})` }} />
              </div>
            )
          case 'circle':
            return (
              <div className="cr-circle" key={i} style={{ ...motion.style, background: `var(--${shape.color})` }} data-reveal="surface">
                <span>{shape.text}</span>
              </div>
            )
          case 'quarter':
            return <div className={`cr-quarter cr-quarter--${shape.side}`} key={i} style={{ ...motion.style, background: `var(--${shape.color})` }} data-reveal="surface" />
          case 'ring':
            return <div className="cr-ring" key={i} style={{ ...motion.style, borderColor: `var(--${shape.color})` }} data-reveal="surface" />
        }
      })}
    </div>
  )
}

function FirstScreen() {
  return (
    <section className="band band--bottle first cr-first" id="top">
      <ShapeBand />
      <Grain />
      <div className="wrap">
        <Header ground="var(--bottle)" />
        <div className="first-copy cr-copy">
          <div className="eyebrow eyebrow--butter" data-reveal>
            Careers
          </div>
          <h1 className="cr-title" data-reveal style={step(1)}>
            <span className="cr-line">
              <span>Join the</span>
              <span className="cr-pill cr-pill--a" data-reveal="pop" style={step(4)} aria-hidden="true" />
              <span>pioneers</span>
            </span>
            <span className="cr-line">
              <span>in</span>
              <span className="cr-pill cr-pill--b" data-reveal="pop" style={step(6)} aria-hidden="true" />
              <span className="is-butter">digital ordering.</span>
            </span>
          </h1>
          <p className="cr-lead" data-reveal style={step(2)}>
            We work hard, and we make time to recharge.
          </p>
          <div className="actions" data-reveal style={step(3)}>
            <Link className="btn btn--butter" to="/careers#roles">
              See open roles
            </Link>
            <a className="btn btn--outline" href="mailto:jobs@onosys.com">
              Email your resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Perks() {
  return (
    <Band tone="paper" className="perks">
      <h2 className="display pg-h2" data-reveal>
        How we work
      </h2>
      <div className="perk-row">
        {PERKS.map(([icon, title, text, color], i) => (
          <article className="perk" key={title} data-reveal style={step(i)}>
            <div className="icon-badge icon-badge--56" style={{ background: `var(--${color})` }}>
              <Icon name={icon} color="var(--ink)" />
            </div>
            <h3>{title}</h3>
            <p className="body">{text}</p>
          </article>
        ))}
      </div>
    </Band>
  )
}

function RoleCard({ role, index, startOpen }: { role: Role; index: number; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen)
  const id = `role-${index}`
  return (
    // The open state lives in data-open, not in className: React rewriting the class would drop
    // the reveal's "is-in" mark and hide the card again.
    <article className="role" data-open={open} data-reveal style={step(index)}>
      <h3 className="role-heading">
        <button className="role-head" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span className="role-meta">
            <span className="badges">
              <Badge>Full time</Badge>
              <Badge tone="oat">Remote</Badge>
              <Badge tone="oat">{role.team}</Badge>
            </span>
            <span className="role-title">{role.title}</span>
          </span>
          <span className="role-toggle">
            <Icon name="down" />
          </span>
        </button>
      </h3>
      <div className="role-body" id={id} inert={!open}>
        <div className="role-inner">
          <p className="role-summary">{role.summary}</p>
          {role.lists && (
            <div className="role-lists">
              {role.lists.map(([heading, items]) => (
                <div key={heading}>
                  <h4>{heading}</h4>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          <div className="role-facts">
            {APPLY.map(([label, value]) => (
              <div key={label}>
                <div className="eyebrow">{label}</div>
                <div className="role-fact">{value}</div>
              </div>
            ))}
          </div>
          <div className="role-foot">
            <p className="body">Onosys is not sponsoring visas at this time.</p>
            <a className="btn btn--moss" href="mailto:jobs@onosys.com">
              Apply by email
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

function Roles() {
  return (
    <Band tone="paper" className="roles" id="roles">
      <div className="head-row" data-reveal>
        <h2 className="display pg-h2">Open roles</h2>
        <p className="roles-count">{ROLES.length} open roles</p>
      </div>
      <div className="role-list">
        {ROLES.map((role, i) => (
          <RoleCard role={role} index={i} startOpen={i === 0} key={role.title} />
        ))}
      </div>
    </Band>
  )
}

export function Careers() {
  return (
    <Page title="Careers | Onosys">
      <FirstScreen />
      <main>
        <Perks />
        <Roles />
        <Closing
          tone="bottle"
          pinTop={70}
          title="No role that fits? Write to us anyway."
          text="Email your resume to jobs@onosys.com and tell us what you do best."
          action={
            <a className="btn btn--butter" href="mailto:jobs@onosys.com">
              Email your resume
            </a>
          }
        />
      </main>
      <Footer />
    </Page>
  )
}
