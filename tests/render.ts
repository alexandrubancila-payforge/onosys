import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import { parse, type HTMLElement } from 'node-html-parser'
import { SITE } from '../src/config/site'

/** Helpers to render Astro pages and components in tests, the way the build does, and read the HTML. */

let container: AstroContainer | undefined

async function getContainer() {
  container ??= await AstroContainer.create({ astroConfig: { site: SITE.url } })
  return container
}

/** A whole page, as the browser at `path` would get it. `props` are what a dynamic page's getStaticPaths gives it. */
export async function renderPage(page: AstroComponentFactory, path: string, props: Record<string, unknown> = {}): Promise<HTMLElement> {
  const html = await (await getContainer()).renderToString(page, { props, request: new Request(new URL(path, SITE.url)), partial: false })
  return parse(html)
}

/** One component on its own, with its props. `path` is the page it is rendered on. */
export async function renderComponent(component: AstroComponentFactory, props: Record<string, unknown> = {}, path = '/'): Promise<HTMLElement> {
  const html = await (await getContainer()).renderToString(component, { props, request: new Request(new URL(path, SITE.url)) })
  return parse(html)
}
