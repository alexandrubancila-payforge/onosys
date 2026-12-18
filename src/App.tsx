import { customers, legal, oloFits, rows, stages, team } from './content'
import { DemoForm } from './DemoForm'
import { Header } from './Header'

const split = 'grid gap-4 lg:grid-cols-3 lg:gap-6'

export function App() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-10 md:px-10 xl:px-[120px]">
      <Header />
      <main className="grid gap-[72px] lg:gap-32">
        <section className="pt-4 lg:pt-8">
          <h1 className="h1">You’ll know who to call.</h1>
          <div className="mt-5 grid gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-6">
            <div className="max-w-[480px] lg:max-w-[336px]">
              <p className="text-sub">
                Every Onosys brand gets its own onboarding and client success team. Here’s how working with us compares with Olo, and when Olo is the
                better choice.
              </p>
              <a href="#demo" className="mt-8 grid h-12 place-items-center rounded-[10px] bg-brand px-6 font-medium transition-colors hover:bg-brand-dark sm:inline-grid">
                Schedule a demo
              </a>
            </div>
            <ul className="grid grid-cols-2 gap-3.5 md:gap-6 lg:col-span-2">
              {team.map((p) => (
                <li key={p.name}>
                  <img src={p.photo} alt="" width={960} height={1150} className="aspect-[384/460] w-full rounded-[14px] bg-line object-cover md:rounded-[20px]" />
                  <p className="mt-3 font-medium">{p.name}</p>
                  <p className="text-sub">{p.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={split}>
          <h2 className="h2">Who you’ll work with</h2>
          <ol className="divide-y divide-line lg:col-span-2">
            {stages.map(([when, what]) => (
              <li key={when} className="grid gap-0.5 py-5 first:pt-1 last:pb-0 md:grid-cols-[252px_1fr] md:gap-6 lg:first:pt-2">
                <h3 className="h3">{when}</h3>
                <p className="text-sub">{what}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <figure>
            <blockquote className="max-w-[720px] text-balance font-head text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.28] tracking-[-0.015em]">
              “Both a pleasure and a refreshing change of pace.”
            </blockquote>
            <figcaption className="mt-4 max-w-[480px] text-sub lg:mt-6">
              Amanda Garetto-Melvin, CMO and COO of Beggars Pizza, on moving its call center and marketplaces to Onosys
            </figcaption>
          </figure>
          <ul className="mt-8 grid gap-6 md:grid-cols-3 lg:mt-14">
            {customers.map(([name, result]) => (
              <li key={name}>
                <h3 className="h3">{name}</h3>
                <p className="mt-1 max-w-[336px] text-sub">{result}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 id="compare" className="h2">Side by side</h2>
          <table role="table" aria-labelledby="compare" className="mt-6 block w-full text-left md:mt-8 md:table md:table-fixed">
            <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
              <tr role="row" className="border-b border-line">
                <th role="columnheader" className="pb-4"><span className="sr-only">Topic</span></th>
                <th role="columnheader" className="h3 pb-4 pr-6 font-head font-semibold">Onosys</th>
                <th role="columnheader" className="h3 pb-4 font-head font-semibold">Olo</th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {rows.map(([topic, us, olo]) => (
                <tr role="row" key={topic} className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-b border-line py-[18px] align-top first:pt-0 last:border-0 md:table-row">
                  <th role="rowheader" scope="row" className="col-span-2 font-head text-xl font-semibold leading-7 md:py-[18px] md:pr-6 md:font-sans md:text-base md:font-medium md:leading-[26px]">{topic}</th>
                  <td role="cell" className="md:py-[18px] md:pr-6"><span aria-hidden className="block text-sub md:hidden">Onosys</span>{us}</td>
                  <td role="cell" className="md:py-[18px]"><span aria-hidden className="block text-sub md:hidden">Olo</span>{olo}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-sub">Olo facts come from its website, news releases and 2024 annual report, checked December 16, 2026.</p>
        </section>

        <section className={split}>
          <h2 className="h2">When Olo is the better choice</h2>
          <ul className="divide-y divide-line lg:col-span-2">
            {oloFits.map((reason) => <li key={reason} className="py-5 first:pt-1 last:pb-0 lg:first:pt-2">{reason}</li>)}
          </ul>
        </section>

        <section id="demo" className="grid scroll-mt-8 gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2">Meet us before you decide</h2>
            <p className="mt-2 max-w-[440px] text-sub lg:mt-3">
              Tell us about your brand and we’ll set up a demo. Prefer to talk? Call{' '}
              <a href="tel:8886667976" className="whitespace-nowrap font-medium text-ink underline underline-offset-4">888.ONOSYS.NOW</a>.
            </p>
          </div>
          <DemoForm />
        </section>
      </main>

      <footer className="mt-[72px] flex flex-col gap-2 border-t border-line pt-6 text-sub md:flex-row md:gap-8 lg:mt-32">
        <p>Copyright 2026 Onosys</p>
        {legal.map(([text, url]) => <a key={text} href={url} className="hover:text-ink">{text}</a>)}
        <a href="mailto:support@onosys.com" className="hover:text-ink">support@onosys.com</a>
      </footer>
    </div>
  )
}
