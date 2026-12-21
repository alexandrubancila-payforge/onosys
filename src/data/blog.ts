/**
 * The Onosys blog. On the live onosys.com it is at /faq, titled "Onosys Blog": its first posts were answers to
 * common questions. Each post's title and the summary its index shows, word for word (read 2026-12-21), newest
 * first, as the live index orders them (it shows no dates). Each post's text is in articles/blog/ (articles.ts).
 */
export interface BlogPost {
  /** The post's address, the same as on the live onosys.com: /faq/<slug>. */
  slug: string
  title: string
  /** For the tab and search results, where the title with " | Onosys" would pass 60 characters. */
  seoTitle?: string
  /** For search results: 120 to 160 characters, written for this site from the post. */
  description: string
  /**
   * The picture on the post's card, in assets/images/: the live onosys.com's cover. Where that cover is a video's
   * YouTube thumbnail at 320 px, the same thumbnail at its largest, from YouTube. Ten of the newer posts had
   * AI-generated covers: those files now hold real photographs from Unsplash (free license), one shoot per post
   * (Daniel, 2026-12-21: "more human", "something different relevant").
   */
  cover: string
  /** The video the live post embeds, on YouTube or Vimeo. The page links to it. */
  video?: string
  /** The summary on the live index, a paragraph per item. */
  summary: string[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'pizza-ranch-modernizes-digital-ordering-with-onosys',
    title: 'Pizza Ranch Modernizes Digital Ordering with Onosys',
    seoTitle: 'Pizza Ranch Modernizes Digital Ordering',
    description: 'Pizza Ranch partnered with Onosys on an integrated online ordering platform for franchise operations, complex menus, loyalty, catering and multi-zone delivery.',
    cover: 'articles/covers/pizza-ranch-modernizes-digital-ordering-with-onosys.jpg',
    summary: [
      'By partnering with Onosys, Pizza Ranch transformed its online ordering ecosystem with a flexible, integrated platform designed to support franchise operations, complex menu configurations, loyalty programs, catering, and multi-zone delivery management.',
    ],
  },
  {
    slug: 'how-mighty-fine-brought-its-in-store-experience-online-with-onosys',
    title: 'How Mighty Fine Brought Its In-Store Experience Online with Onosys',
    seoTitle: 'How Mighty Fine Took Its In-Store Experience Online',
    description: 'Mighty Fine, a counter-service burger, fries and shakes concept, worked with Onosys to bring its in-store personality to an online ordering experience.',
    cover: 'articles/covers/how-mighty-fine-brought-its-in-store-experience-online-with-onosys.jpg',
    summary: [
      'Mighty Fine is a burger, fries, and shakes concept with a loyal guest following and a distinct counter-service experience. From the moment guests walk in, the brand’s personality comes through in the details: the visuals, the simplicity of ordering, and the quick, classic feel of an old-school burger stop. But for Mighty Fine, translating that in-store charm into an online ordering experience wasn’t easy — especially with a system that wasn’t built to match how the concept actually operates. That’s where Onosys came in.',
    ],
  },
  {
    slug: 'how-rudys-bar-b-q-modernized-online-ordering-without-compromising-operations',
    title: 'How Rudy’s Bar-B-Q Modernized Online Ordering Without Compromising Operations',
    seoTitle: 'How Rudy’s Bar-B-Q Modernized Online Ordering',
    description: 'Rudy’s Bar-B-Q partnered with Onosys on online ordering built around quarter-pound meat increments and large scheduled group orders, not a simplified menu.',
    cover: 'articles/covers/how-rudys-bar-b-q-modernized-online-ordering-without-compromising-operations.jpg',
    summary: [
      'For iconic restaurant brands, digital ordering can’t be an afterthought, it has to reflect how food is actually prepared, sold, and fulfilled in real kitchens. Rudy’s “Country Store” and Bar-B-Q, a Texas-born staple known for oak-fired pits, meats sold by the pound, and high-volume group meals, faced a challenge many legacy brands encounter: their existing online ordering tools couldn’t keep up with the operational realities of the business. Rather than simplifying the menu to fit a rigid platform, Rudy’s partnered with Onosys to build an online ordering experience designed around how the brand truly operates, from quarter-pound meat increments to large, scheduled group orders.',
    ],
  },
  {
    slug: 'authentic-branding-in-digital-ordering-why-one-size-doesnt-fit',
    title: 'Authentic Branding in Digital Ordering: Why “One-Size” Doesn’t Fit',
    seoTitle: 'Authentic Branding in Digital Ordering',
    description: 'Why a digital ordering experience that looks like a competitor’s undercuts your brand, and why online ordering is now a brand touchpoint in fast casual and QSR.',
    cover: 'articles/covers/authentic-branding-in-digital-ordering-why-one-size-doesnt-fit.jpg',
    summary: [
      'Consumers today expect more than capability, they expect connection. In the fast-casual and QSR segments, the difference between good and great is increasingly defined by how the digital ordering experience reflects your brand. A recent study found that tech-enabled formats like mobile pickup are delivering faster service and higher satisfaction, signaling that digital ordering is now a brand touchpoint, not merely a convenience. Amid these shifts, a digital ordering interface that looks and feels identical to your competitor undercuts your differentiation.',
    ],
  },
  {
    slug: 'hidden-costs-fee-traps-and-why-the-total-cost-of-ownership-should-drive-your-platform-decision',
    title: 'Hidden Costs, Fee Traps, and Why the Total Cost of Ownership Should Drive Your Platform Decision',
    seoTitle: 'Hidden Costs, Fee Traps and Total Cost of Ownership',
    description: 'Why total cost of ownership of a digital ordering platform is a strategic decision for restaurant operators facing tight margins, hidden costs and fee traps.',
    cover: 'articles/covers/hidden-costs-fee-traps-and-why-the-total-cost-of-ownership-should-drive-your-platform-decision.jpg',
    summary: [
      'Restaurant operators are navigating one of the most challenging margin environments in recent years: inflation, labor shortages, supply-chain disruption and shifting consumer behavior all combine to erode profits. At the same time, digital ordering and off-premises channels continue their relentless rise, meaning your technology investment must deliver ROI and not become a cost burden. In that context, the total cost of ownership of your digital ordering platform is not just an operational detail, it is a strategic decision.',
    ],
  },
  {
    slug: 'the-ownership-shift-in-restaurant-tech-what-brands-must-ask-after-olos-acquisition',
    title: 'The Ownership Shift in Restaurant Tech: What Brands Must Ask After Olo’s Acquisition',
    seoTitle: 'The Ownership Shift in Restaurant Tech After Olo',
    description: 'After Olo’s acquisition by Thoma Bravo, restaurant brands should ask who owns the ordering stack, the data and the guest experience, and how incentives shift.',
    cover: 'articles/covers/the-ownership-shift-in-restaurant-tech-what-brands-must-ask-after-olos-acquisition.jpg',
    summary: [
      'When Olo announced its acquisition by Thoma Bravo in a roughly $2 billion all‐cash transaction, it reframed the conversation for restaurant brands. What previously might have been a feature-comparison of ordering platforms now demands a deeper question: Who owns the stack, the data, and the guest experience? When a platform shifts from being an independent specialist to being part of a broader-software private-equity portfolio, the incentives, priorities and flexibility can change.',
    ],
  },
  {
    slug: 'beyond-the-template-why-restaurant-brands-must-take-back-their-digital-presence',
    title: 'Beyond the Template: Why Restaurant Brands Must Take Back Their Digital Presence',
    seoTitle: 'Beyond the Template: Reclaim Your Digital Presence',
    description: 'Why restaurant brands are moving past plug-and-play ordering platforms, and how Onosys offers flexible, brand-first online ordering and marketplace management.',
    cover: 'articles/covers/beyond-the-template-why-restaurant-brands-must-take-back-their-digital-presence.jpg',
    summary: [
      'The restaurant landscape is evolving faster than ever — and so are the expectations of digital diners. As the quick-service and fast-casual industries become more fragmented, one thing is clear: a one-size-fits-all approach to online ordering no longer fits anyone. Yet, many brands still rely on legacy “plug-and-play” platforms that strip away identity in the name of convenience. With Olo’s recent acquisition by Thoma Bravo, the question for leading restaurant brands isn’t just who powers your digital experience — it’s who owns it. Onosys helps restaurant brands reclaim their digital presence with flexible, brand-first online ordering and marketplace management solutions that bring authenticity back to the guest experience, leading to brand loyalty and an increase in both guest visits and digital revenue.',
    ],
  },
  {
    slug: 'why-leading-restaurant-brands-are-switching-to-onosys',
    title: 'Why Leading Restaurant Brands Are Switching to Onosys',
    seoTitle: 'Why Top Restaurant Brands Are Switching to Onosys',
    description: 'Multiple industry-leading restaurant brands adopted Onosys Marketplace Management in the past year for flexible, future-ready tools without legacy price tags.',
    cover: 'articles/covers/why-leading-restaurant-brands-are-switching-to-onosys.jpg',
    summary: [
      'Over the past year, multiple industry-leading restaurant brands have adopted Onosys Marketplace Management. Why? Because Onosys delivers flexible, future-ready solutions that help restaurants thrive in a rapidly changing market—without the high price tag of legacy providers.',
    ],
  },
  {
    slug: 'one-portal-every-platform-simplifying-third-party-delivery-management',
    title: 'One Portal, Every Platform: Simplifying Third-Party Delivery Management',
    seoTitle: 'One Portal, Every Platform: Third-Party Delivery',
    description: 'Onosys Marketplace Management lets brands manage menus, pricing, orders and analytics across DoorDash, Uber Eats and Grubhub in one portal linked to the POS.',
    cover: 'articles/covers/one-portal-every-platform-simplifying-third-party-delivery-management.jpg',
    summary: [
      'Managing third-party platforms doesn’t have to be a time-consuming tangle of tablets, manual entry, and mismatched menus. At Onosys, our Marketplace Management solution gives restaurant brands the tools to oversee menus, pricing, orders, and analytics across DoorDash, Uber Eats, Grubhub, and more—all from one unified portal. Orders flow directly into your POS—no re-typing, fewer errors, less staff time wasted.',
    ],
  },
  {
    slug: 'flexibility-confidence-control-why-restaurants-are-choosing-onosys',
    title: 'Flexibility, Confidence, & Control: Why Restaurants are Choosing Onosys',
    seoTitle: 'Flexibility, Confidence, & Control: Choosing Onosys',
    description: 'With mergers, layoffs and product sunsets reshaping restaurant tech, here is why brands are re-evaluating their digital ordering partner and choosing Onosys.',
    cover: 'articles/covers/flexibility-confidence-control-why-restaurants-are-choosing-onosys.jpg',
    summary: [
      'Restaurant brands are operating in one of the most volatile tech landscapes we\'ve ever seen. Mergers. Layoffs. Product sunsets. Vendor acquisitions. What used to be a "set-it-and-forget-it" system is now a critical line of business in need of scrutiny. If your digital ordering partner hasn’t evolved at the same pace as your business, it might be time to reconsider.',
    ],
  },
  {
    slug: 'a-lot-has-changed-in-digital-ordering-has-your-platform',
    title: 'A Lot Has Changed in Digital Ordering. Has Your Platform?',
    seoTitle: 'A Lot Has Changed in Digital Ordering. Has Yours?',
    description: 'Mergers, layoffs, product sunsets and vendor acquisitions have made digital ordering a line of business that needs scrutiny; is your platform keeping pace?',
    cover: 'articles/covers/a-lot-has-changed-in-digital-ordering-has-your-platform.jpg',
    summary: [
      'Restaurant brands are operating in one of the most volatile tech landscapes we\'ve ever seen. Mergers. Layoffs. Product sunsets. Vendor acquisitions. What used to be a "set-it-and-forget-it" system is now a critical line of business in need of scrutiny. If your digital ordering partner hasn’t evolved at the same pace as your business, it might be time to reconsider.',
    ],
  },
  {
    slug: 'own-your-data-own-your-guests-the-onosys-difference',
    title: 'Own Your Data, Own Your Guests: The Onosys Difference',
    seoTitle: 'Own Your Data, Own Your Guests',
    description: 'Why restaurants should own the guest data from digital ordering, when many third-party platforms collect, monetize and keep it to build their own marketplaces.',
    cover: 'articles/covers/own-your-data-own-your-guests-the-onosys-difference.jpg',
    summary: [
      'In the world of digital ordering, data is everything. It’s what powers your marketing strategy, personalizes the guest experience, and drives repeat business. But here’s the hard truth: if you don’t own your customer data, someone else is profiting from it.',
      'At Onosys, we believe that your guests belong to you—not your vendor.',
      'Many third-party platforms - probably the one you have been saddled with for years - and some online ordering providers collect, monetize, and retain ownership of your customer data. They use it to build their own marketplaces, retarget your customers, and profit from insights that you should control.',
    ],
  },
  {
    slug: 'the-online-ordering-platform-you-thought-you-knew--reimagined-for-todays-restaurants',
    title: 'The Online Ordering Platform You Thought You Knew—Reimagined for Today’s Restaurants',
    seoTitle: 'The Online Ordering Platform You Thought You Knew',
    description: 'Onosys has reengineered its online ordering platform from the ground up for multi-unit restaurant brands that want agility, customization and digital control.',
    cover: 'articles/covers/the-online-ordering-platform-you-thought-you-knew-reimagined-for-todays-restaurants.jpg',
    summary: [
      'If you think you know Onosys, it’s time to take another look.',
      'Over the past few years, we’ve quietly but powerfully reengineered the Onosys platform from the ground up—transforming it into a fully modern digital ordering solution for the complexities of today’s restaurant landscape. While we’ve always been known for powering great pizza experiences (and that remains a core strength), the new Onosys is built to serve a much broader audience of multi-unit restaurant brands who demand agility, customization, and full-stack digital control.',
    ],
  },
  {
    slug: 'how-onosys-is-powering-custom-ordering-solutions-for-restaurants',
    title: 'How Onosys Is Powering Custom Ordering Solutions for Restaurants',
    seoTitle: 'How Onosys Powers Custom Ordering for Restaurants',
    description: 'In an Inc Tank GTM interview, Onosys President Chris Anderle explains how its white-label online ordering platform serves national chains and regional groups.',
    cover: 'articles/covers/how-onosys-is-powering-custom-ordering-solutions-for-restaurants.jpg',
    summary: [
      'When it comes to online ordering, one size definitely doesn’t fit all. In this recent interview with Inc Tank GTM, Onosys President Chris Anderle shares how the company is redefining what restaurant brands can expect from a white-label ordering platform.',
      'Through ongoing investment in platform innovation, Onosys has continued to evolve—making its technology more intuitive, user-friendly, and flexible for restaurants of all sizes. From streamlined marketplace integration to customizable backend controls, the platform now supports a wide range of users—whether you’re running a national chain or a growing regional group.',
    ],
  },
  {
    slug: 'your-online-ordering-platform-shouldnt-cost-you-control-or-30-of-your-margin',
    title: 'Your Online Ordering Platform Shouldn’t Cost You Control - or 30% of Your Margin',
    seoTitle: 'Your Ordering Platform Shouldn’t Cost You 30%',
    description: 'With Olo reportedly considering a sale, restaurant operators have reason to re-evaluate their tech stack and ordering platforms that cost control and margin.',
    cover: 'articles/covers/your-online-ordering-platform-shouldnt-cost-you-control-or-30-of-your-margin.jpg',
    summary: [
      'Restaurant tech supplier Olo is reportedly considering a sale. That headline alone should give every restaurant operator pause—and not just Olo customers.',
      'Because whether you\'re locked into a legacy system or simply “making do” with a platform that doesn\'t quite fit your brand or margins, this moment is a wake-up call. It\'s time to re-evaluate your restaurant tech stack.',
    ],
  },
  {
    slug: 'chicken-wars-2-0-how-menu-innovation-and-digital-ordering-drive-growth',
    title: 'Chicken Wars 2.0: How Menu Innovation and Digital Ordering Drive Growth',
    seoTitle: 'Chicken Wars 2.0: Menu Innovation, Digital Ordering',
    description: 'As QSR and fast casual brands race to launch new chicken items, digital ordering platforms play a critical role in launching and promoting them successfully.',
    cover: 'articles/covers/chicken-wars-2-0-how-menu-innovation-and-digital-ordering-drive-growth.jpg',
    summary: [
      'The QSR and fast-casual industries are experiencing a renewed surge in chicken menu innovations. From major players like McDonald\'s and Taco Bell to emerging fast-casual brands, the competition to captivate customers with new chicken offerings is intensifying. This "Chicken Wars 2.0" underscores the critical role of digital ordering platforms in successfully launching and promoting these new items.',
    ],
  },
  {
    slug: 'data-driven-decisions-for-off-premise-operations-turning-insights-into-action',
    title: 'Data-Driven Decisions for Off-Premise Operations: Turning Insights Into Action',
    seoTitle: 'Data-Driven Decisions for Off-Premise Operations',
    description: 'How restaurants can use online order data to refine off-premise operations, improve marketing and deepen customer engagement beyond a basic ordering system.',
    cover: 'articles/covers/data-driven-decisions-for-off-premise-operations-turning-insights-into-action.jpg',
    summary: [
      'The off-premise dining experience has become a cornerstone of the restaurant industry, with customers expecting convenience, speed, and personalization at every step. To meet these expectations, restaurants need more than just a functional online ordering system—they need actionable insights derived from data. Leveraging data from online orders isn’t just a nice-to-have; it’s a game-changer for refining operations, enhancing marketing efforts, and deepening customer engagement.',
    ],
  },
  {
    slug: 'onosys-at-international-pizza-expo-2025-a-slice-of-success',
    title: 'Onosys at International Pizza Expo 2025: A Slice of Success',
    seoTitle: 'Onosys at International Pizza Expo 2025',
    description: 'Highlights from Onosys at the International Pizza Expo in Las Vegas, where it teamed with Fishbowl to show digital ordering paired with data-driven marketing.',
    cover: 'articles/covers/onosys-at-international-pizza-expo-2025-a-slice-of-success.jpg',
    summary: [
      'The Onosys team had an incredible time in Las Vegas this past March connecting with brands, partners, and pizza pros from across the industry — and we’re excited to share a few highlights from our experience. We were proud to team up with our amazing partners at Fishbowl throughout the event. Together, we showcased how combining powerful digital ordering with data-driven marketing can help brands drive smarter growth, unlock deeper customer insights, and deliver seamless guest experiences. It was a perfect pairing…like pizza and mozzarella!',
    ],
  },
  {
    slug: 'great-product-better-people-the-onosys-difference-in-client-success',
    title: 'Great Product. Better People. The Onosys Difference in Client Success',
    seoTitle: 'Great Product. Better People. Onosys Client Success',
    description: 'Onosys says technology alone isn’t enough: its people work as an extension of your team on challenges unique to your brand, beyond its ordering platform.',
    cover: 'articles/covers/great-product-better-people-the-onosys-difference-in-client-success.jpg',
    summary: [
      'At Onosys, we know that great technology alone isn\'t enough. What sets us apart isn\'t just our robust digital ordering platform—it’s our people and our commitment to your success. We aren’t just a vendor; we’re an extension of your team, working alongside you to tackle the challenges unique to your brand.',
    ],
  },
  {
    slug: 'onosys-expands-marketplace-management-adoption-with-eight-leading-restaurant-brands',
    title: 'Onosys Expands Marketplace Management Adoption with Eight Leading Restaurant Brands',
    seoTitle: 'Onosys Marketplace Management Adopted by 8 Brands',
    description: 'Eight prominent restaurant brands adopted Onosys Third-Party Marketplace Management over the last year, a milestone for the multi-unit ordering provider.',
    cover: 'articles/covers/onosys-expands-marketplace-management-adoption-with-eight-leading-restaurant-brands.jpg',
    summary: [
      'Onosys, a leading provider of custom digital ordering solutions for multi-unit restaurant brands, is celebrating a significant milestone: eight prominent restaurant brands have adopted its Third-Party Marketplace Management solution over the last year.',
    ],
  },
  {
    slug: '4-new-fast-casual-concepts-catching-our-attention',
    title: '4 New Fast Casual Concepts Catching Our Attention',
    description: 'Fast casual sits between fast food and full service. A look at four emerging fast casual concepts and trends, and how Onosys can help restaurant brands.',
    cover: 'articles/covers/4-new-fast-casual-concepts-catching-our-attention.jpg',
    summary: [
      'Fast casual fills that sweet spot between fast food and full service — think Panera versus McDonald’s or, on the other side, Olive Garden. Diners pick fast casual for a host of reasons like healthier, higher-quality menu options or choice to dine on-premise or to-go. Learn more about emerging fast casual concept trends and how Onosys can help.',
    ],
  },
  {
    slug: 'why-your-pizza-restaurant-needs-a-call-center',
    title: 'Why Your Pizza Restaurant Needs a Call Center',
    description: 'How an adaptable call center solution helps pizza restaurants with smaller teams overcome worker shortages, improve delivery times and capture new revenue.',
    cover: 'articles/covers/why-your-pizza-restaurant-needs-a-call-center.jpg',
    summary: [
      'Busy pizza restaurants have a lot to juggle, and today’s market conditions aren’t making it any easier. Many pizza restaurant owners are working with smaller teams to meet steady (and in some cases, rising) demand, stretching the workers they do have to the limit. Learn more about how our adaptable call center solution will help you overcome worker shortages, improve delivery times and capture new revenue.',
    ],
  },
  {
    slug: 'the-digital-shift-31-of-restaurants-today-get-50-of-their-revenue-online',
    title: 'The Digital Shift: 31% of Restaurants Today Get 50% of Their Revenue Online',
    seoTitle: '31% of Restaurants Get 50% of Revenue Online',
    description: 'A PYMNTS/Paytronix study finds 31% of restaurants get half their revenue online; how the Onosys in-house ordering platform gives data insights that cut costs.',
    cover: 'articles/covers/the-digital-shift-31-of-restaurants-today-get-50-of-their-revenue-online.jpg',
    summary: [
      'Covid impacted virtually every consumer sector to some degree, but few industries embraced technology with the gusto of the restaurant industry. Today, a recent PYMTS/Paytronix study reveals, 31% of restaurants get 50% of their revenue online. The Onosys in-house ordering platform helps restaurant owners make better use of their employees’ talents while delivering deep, big picture data insights into customer behavior, sales cycles, and inventory usage — information that can be put to use to immediately cut costs and improve ROI.',
    ],
  },
  {
    slug: '4-ways-qsr-and-fast-casual-restaurants-can-fight-inflation-as-costs-rise',
    title: '4 Ways QSR and Fast Casual Restaurants Can Fight Inflation As Costs Rise',
    seoTitle: '4 Ways QSR and Fast Casual Can Fight Inflation',
    description: 'Four high-impact operational approaches to help QSR and fast casual restaurants protect thin margins as inflation raises inventory, wage and utility costs.',
    cover: 'articles/covers/4-ways-qsr-and-fast-casual-restaurants-can-fight-inflation-as-costs-rise.jpg',
    summary: [
      'As businesses all over the country are discovering first hand, quickly rising inflation impacts everything from inventory costs to employee wages to utility bills — in an industry where low margins are common even in good times, the impact can be devastating. These four tips will inspire you to take a fresh look at a few high-impact operational approaches.',
    ],
  },
  {
    slug: 'dont-fall-into-these-three-delivery-pitfalls',
    title: 'Don’t Fall Into These Three Delivery Pitfalls',
    description: 'Diners rarely reorder after a mediocre first delivery. Three common problems faced by delivery brands, and how a little planning helps restaurants avoid them.',
    cover: 'articles/covers/dont-fall-into-these-three-delivery-pitfalls.jpg',
    summary: [
      'Diners have so many options in some markets that they are unlikely to reward restaurants with repeat orders if the first delivery experience is mediocre. The good news is that you can avoid the issues that hurt delivery brands with a little pre-planning and attention to detail. Start by considering these three potential problems faced by delivery brands.',
    ],
  },
  {
    slug: 'answer-these-3-questions-to-increase-direct-online-ordering-sales',
    title: 'Answer These 3 Questions to Increase Direct Online Ordering Sales',
    seoTitle: '3 Questions to Boost Direct Online Ordering Sales',
    description: 'Three questions to help restaurant owners build loyalty and grow direct online ordering sales, including with digital-only customers they may never see.',
    cover: 'articles/covers/answer-these-3-questions-to-increase-direct-online-ordering-sales.jpg',
    summary: [
      'Landing on the best strategy for building customer loyalty and repeat sales is challenging enough when it comes to reaching in-person diners, but what about digital-only customers? With online ordering on the rise everywhere and a customer base that has latched on to the concept across most demographics, restaurant owners must consider new strategies. Working through these three questions will help you develop a plan to not only increase online sales but to foster new, lasting customer relationships, even with those customers you may never see.',
    ],
  },
  {
    slug: 'what-is-a-true-frictionless-online-ordering-experience',
    title: 'What Is a True Frictionless Online Ordering Experience?',
    seoTitle: 'What Is a Frictionless Online Ordering Experience?',
    description: 'How Onosys omnichannel online ordering features let customers control their experience, increase order size and keep your brand front and center.',
    cover: 'articles/covers/what-is-a-true-frictionless-online-ordering-experience.jpg',
    summary: [
      'Online ordering and delivery has become an everyday convenience for diners across virtually every demographic. With the rise in popularity of apps like Uber Eats and DoorDash and proprietary online ordering platforms, restaurants that have yet to invest in frictionless ordering solutions are at a distinct disadvantage in many markets across the country. Learn how our omnichannel ordering features let customers control their ordering experience with our full suite of ordering solutions that increase order size and keep your brand front and center.',
    ],
  },
  {
    slug: 'meeting-the-rising-expectations-of-todays-qsr-diner-5-restaurant-growth-strategies-for-2022-and-beyond',
    title: 'Meeting the Rising Expectations of Today’s QSR Diner: 5 Restaurant Growth Strategies for 2022 and Beyond',
    seoTitle: '5 QSR Growth Strategies for 2022 and Beyond',
    description: 'QSR customers now expect more convenience. Five growth strategies blend digital ordering tech, loyalty incentives and modern marketing, with help from Onosys.',
    cover: 'articles/covers/meeting-the-rising-expectations-of-todays-qsr-diner-5-restaurant-growth-strategies-for-2022-and-beyond.jpg',
    summary: [
      'Now that QSR and fast casual restaurant customers have experienced increased convenience, new digital ordering habits have formed and created a higher standard for quick-service restaurant service, we can all assume these customer expectations aren’t just a passing fad; they’re here to stay. With help from Onosys, you can bring together the right blend of tech, loyalty incentives, and modern marketing techniques, QSRs are sure to put up even bigger numbers heading into 2023 and beyond.',
    ],
  },
  {
    slug: 'top-4-qsr-trends-happening-right-now',
    title: 'Top 4 QSR Trends Happening Right Now',
    description: 'Four trends behind the continued success of QSR brands after the pandemic, from drive-thrus to contactless delivery, for national and local restaurant brands.',
    cover: 'articles/covers/top-4-qsr-trends-happening-right-now.jpg',
    summary: [
      'While many service industries suffered financially during the COVID-19 pandemic, one food industry sector came out ahead: Quick Service Restaurants (QSRs). Diners enthusiastically embraced QSR businesses offering drive-thrus and contactless delivery of meals that traveled well, allowing people stuck at home to enjoy familiar favorites. As we fully emerge from living under pandemic restrictions, the QSR sector is still going strong. These four trends are driving the continued success of national and local restaurant brands alike.',
    ],
  },
  {
    slug: 'amidst-staffing-challenges-restaurants-will-depend-on-technology-to-create-connections-with-customers',
    title: 'Amidst Staffing Challenges, Restaurants Will Depend on Technology to Create Connections with Customers',
    seoTitle: 'Restaurants Will Rely on Tech Amid Staffing Gaps',
    description: 'Staffing remains the biggest challenge for restaurants after lockdowns, and savvy operators are turning to technology and automation to connect with customers.',
    cover: 'articles/covers/amidst-staffing-challenges-restaurants-will-depend-on-technology-to-create-connections-with-customers.jpg',
    summary: [
      'While many organizations and businesses have bounced back since pandemic lockdowns were mostly lifted, restaurants have had a harder time. One big, glaring issue? Staffing. While the situation seems bleak, savvy operators are embracing technology — especially automation — as a way to overcome staffing issues.',
    ],
  },
  {
    slug: 'ghost-kitchens-the-rise-of-virtual-restaurants',
    title: 'Ghost Kitchens: The Rise of Virtual Restaurants',
    description: 'Onosys suits ghost kitchens as a first-party delivery portal with last-mile tools: route ordering by size and value, driver tracking and proof of delivery.',
    cover: 'articles/covers/ghost-kitchens-the-rise-of-virtual-restaurants.jpg',
    summary: [
      'Onosys is an ideal partner for virtual kitchen startups. As a first-party delivery portal, restaurants operators and in-house driver fleets benefit from a suite of last-mile delivery functionality. The platform centralizes route orders by size, value, capacity and destination, allowing real-time driver tracking and proof of delivery, and a variety of customer-facing feedback and notification features.',
    ],
  },
  {
    slug: 'digitalization-will-help-combat-restaurant-supply-chain-shortages',
    title: 'Digitalization Will Help Combat Restaurant Supply Chain Shortages',
    seoTitle: 'Digitalization Will Help Combat Supply Shortages',
    description: 'QSR and fast casual restaurants face supply chain challenges as the pandemic fades. How digitalization can help them respond to shortages.',
    cover: 'articles/covers/digitalization-will-help-combat-restaurant-supply-chain-shortages.jpg',
    summary: [
      'As the pandemic fog lifts and the world gradually returns to “normal,” rather than finding relief, many QSR and fast casual restaurants are facing a whole new set of challenges triggered by supply chain issues that have plagued virtually every sector over the past several months.',
    ],
  },
  {
    slug: 'in-2022-restaurant-tech-adoption-will-be-essential-for-customer-attraction-and-loyalty',
    title: 'In 2022, Restaurant Tech Adoption Will Be Essential for Customer Attraction and Loyalty',
    seoTitle: 'In 2022, Restaurant Tech Adoption Is Essential',
    description: 'The National Restaurant Association’s State of the Restaurant Industry report says customer-friendly tech investment is key to staying competitive in 2022.',
    cover: 'articles/covers/in-2022-restaurant-tech-adoption-will-be-essential-for-customer-attraction-and-loyalty.jpg',
    summary: [
      'The latest National Restaurant Association “State of the Restaurant Industry” report paints a clear picture of what it will take for restaurants to remain competitive in 2022: more investment in customer-friendly tech. While the service industry continues recovering from the impact of the COVID-19 pandemic, the report shows that the restaurant sector is making up some of that lost ground.',
    ],
  },
  {
    slug: 'how-to-leverage-delivery-service-providers-like-doordash-drive-and-uber-direct-for-your-first-party-online-orders',
    title: 'How to Leverage Delivery Service Providers like DoorDash Drive and Uber Direct for Your First-Party Online Orders',
    seoTitle: 'Leverage DoorDash Drive and Uber Direct',
    description: 'Using DoorDash Drive or Uber Direct for delivery lets restaurants keep first-party online orders and the guest relationship that marketplaces take away.',
    cover: 'articles/covers/how-to-leverage-delivery-service-providers-like-doordash-drive-and-uber-direct-for-your-first-party-online-orders.jpg',
    summary: [
      'Going through a third party means mostly eliminating the restaurant-guest connection, reducing the restaurant’s ability to build long-term customer relationships and to have control over what happens to orders when they are picked up.',
    ],
  },
  {
    slug: 'how-to-convert-customers-to-first-party-ordering-using-restaurant-marketplaces',
    title: 'How to Convert Customers to First-Party Ordering Using Restaurant Marketplaces',
    seoTitle: 'Convert Customers to First-Party Ordering',
    description: 'How restaurants can use marketplaces like DoorDash and Uber Eats for discovery, then move guests to their own first-party online ordering channel.',
    cover: 'articles/covers/how-to-convert-customers-to-first-party-ordering-using-restaurant-marketplaces.jpg',
    summary: [
      'Now that we’re in the post-pandemic era, many restaurant owners are ready to consider alternative ordering options to third-party marketplaces like DoorDash and Uber Eats, which was the quick-fix bandaid to revenue that helped bridge the gap between diners and in-house dining opportunities during lockdowns.',
    ],
  },
  {
    slug: 'the-top-5-things-restaurants-should-look-for-in-an-online-ordering-system',
    title: 'The Top 5 Things Restaurants Should Look for in an Online Ordering System',
    seoTitle: '5 Things to Look for in an Online Ordering System',
    description: 'Five things restaurants should look for when adding or replacing an online ordering system to expand their customer base and increase revenue.',
    cover: 'articles/covers/the-top-5-things-restaurants-should-look-for-in-an-online-ordering-system.jpg',
    summary: [
      'Today’s customers want great food with excellent service that’s just a tap or click away. Of course, brick-and-mortar restaurants are still in demand — but by adding a new online ordering system, or replacing an older one, restaurants can effectively expand their customer base and increase revenue.',
    ],
  },
  {
    slug: '6-things-weve-learned-about-online-ordering-after-covid-part-3-of-3',
    title: '6 Things We’ve Learned about Online Ordering After COVID (Part 3 of 3)',
    seoTitle: '6 Online Ordering Lessons After COVID (Part 3 of 3)',
    description: 'Final part of Onosys’s series on pandemic lessons for online ordering: two last takeaways and strategies to move restaurants forward into 2022.',
    cover: 'articles/covers/6-things-weve-learned-about-online-ordering-after-covid-part-3-of-three.jpg',
    summary: [
      'This is our final piece in a 3-part series in the lessons we learned during the pandemic. Part one covered why dedicated online ordering solutions are worth the investment and the benefits of a first-party online ordering platform over third-party solutions. Part two highlighted why not all ordering solutions are equal and the importance of guest trust and a consistent customer journey. While the pandemic will soon be in our rearview mirrors, here are two final things we learned during the pandemic and strategies to drive restaurants forward into 2022.',
    ],
  },
  {
    slug: '6-things-weve-learned-about-online-ordering-after-covid-part-2-of-3',
    title: '6 Things We’ve Learned about Online Ordering After COVID (Part 2 of 3)',
    seoTitle: '6 Online Ordering Lessons After COVID (Part 2 of 3)',
    description: 'Part two of the series on online ordering after COVID: why the mobile experience and guest trust became deciding factors for revenue and loyalty.',
    cover: 'articles/covers/6-things-weve-learned-about-online-ordering-after-covid-part-2-of-three.jpg',
    summary: [
      'This week we are sharing two more lessons that we learned while the restaurant industry as a whole was trying to figure out operations, customer service, and customer experience during a pandemic.2020 and into 2021 has pushed QSR and restaurants to really take a deep look at their online ordering solutions and how they impact not only revenue but also customer experience and loyalty. Both the mobile experience as well as guest trust became crucial deciding factors for customers looking to purchase their next meal.',
    ],
  },
  {
    slug: '6-things-weve-learned-about-online-ordering-after-covid-part-1-of-3',
    title: '6 Things We’ve Learned about Online Ordering After COVID (Part 1 of 3)',
    seoTitle: '6 Online Ordering Lessons After COVID (Part 1 of 3)',
    description: 'Part one of the series on online ordering after COVID: lessons on customer behavior and where cheap, temporary ordering solutions fell short for restaurants.',
    cover: 'articles/covers/6-things-weve-learned-about-online-ordering-after-covid-part-1-of-three.jpg',
    summary: [
      'The COVID -19 pandemic has been a harrowing, stressful period for restaurant and franchise owners. To survive, restaurants had to quickly offer take-out/delivery and online ordering or risk closing up shop. Because the entire industry was thrown into the fire at once, we can glean some important lessons about customer behaviors and preferences. We can also pinpoint some of the failings of cheap, temporary online ordering solutions. Consider these observations from part 1 of our 3 part series as you assess your current online ordering platform and plan for 2022.',
    ],
  },
  {
    slug: 'what-kind-of-data-is-tracked-and-stored-in-a-web-ordering-platform',
    title: 'What Kind Of Data Is Tracked And Stored In A Web Ordering Platform?',
    seoTitle: 'Data Tracked and Stored in a Web Ordering Platform',
    description: 'What data Onosys tracks and stores in a web ordering platform: customer, transaction and order data, platform health data, and Google Analytics numbers.',
    cover: 'articles/covers/what-kind-of-data-is-tracked-and-stored-in-a-web-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=RtxoS1NLeLQ',
    summary: [
      'Here at Onosys, we collect a lot of data. We process a large volume of transactions so that means we have lots of customer data, transaction data, and general order information.',
    ],
  },
  {
    slug: 'what-will-the-onosys-catering-solution-do',
    title: 'What Will The Onosys Catering Solution Do?',
    description: 'How Onosys plans to handle catering orders for restaurant brands, building on how its online ordering platform already supports catering today.',
    cover: 'articles/covers/what-will-the-onosys-catering-solution-do.jpg',
    video: 'https://www.youtube.com/watch?v=oLZn-O2Ky4Y',
    summary: [
      'Here at Onosys we\'re putting a lot of thought into our upcoming catering offering. Currently, Onosys handles catering orders for our brands similarly to how we handle online orders.',
    ],
  },
  {
    slug: 'why-should-restaurant-brands-consider-catering',
    title: 'Why Should Restaurant Brands Consider Catering?',
    description: 'Why restaurant brands should consider catering: the rise before COVID-19, the pandemic slump, and why catering is expected to return as a key revenue channel.',
    cover: 'articles/covers/why-should-restaurant-brands-consider-catering.jpg',
    video: 'https://www.youtube.com/watch?v=kF_97NrPprc',
    summary: [
      'Catering is an interesting topic in today\'s world given the pandemic. Prior to COVID-19, we started to see a serious rise in the number of restaurants that were offering catering to businesses. Afterwards, however, the catering industry took a big hit once office work and gatherings were limited. What we do know is that catering will come back and will once again be an important facet to the restaurant industry.',
    ],
  },
  {
    slug: 'how-does-a-restaurant-brand-enable-delivery-in-2020',
    title: 'How Does A Restaurant Brand Enable Delivery In 2021?',
    seoTitle: 'How Does a Restaurant Brand Enable Delivery?',
    description: 'The ways a restaurant brand can enable delivery, from easy third-party marketplaces to a direct channel that avoids high fees and keeps customer data.',
    cover: 'articles/covers/how-does-a-restaurant-brand-enable-delivery.jpg',
    video: 'https://www.youtube.com/watch?v=XLsVOZ-cVzs',
    summary: [
      'Restaurants have quite a few options to enable delivery in today\'s world. The easiest method with the lowest barrier to entry is to sign up for the many third party American marketplaces. But this isn’t necessarily the best way for restaurants to enable delivery.',
    ],
  },
  {
    slug: 'how-does-onosys-enable-delivery-for-restaurants',
    title: 'How Does Onosys Enable Delivery For Restaurants?',
    description: 'How Onosys enables delivery for restaurants as third-party marketplaces lower the barrier to entry, and how brands can offer delivery on their own ordering.',
    cover: 'articles/covers/how-does-onosys-enable-delivery-for-restaurants.jpg',
    video: 'https://www.youtube.com/watch?v=bDI9wrxAYto',
    summary: [
      'Delivery has become a very important requirement in the restaurant space. In the last 5-7 years alone, third party marketplaces have increasingly disrupted the space and lowered the barrier to entry in offering delivery services.',
    ],
  },
  {
    slug: 'how-does-onosys-integrate-with-every-point-of-sale-and-third-party-marketplace',
    title: 'How Does Onosys Integrate With Every Point-Of-Sale And Third Party Marketplace?',
    seoTitle: 'How Onosys Integrates With POS and Marketplaces',
    description: 'How Onosys connects online ordering to POS systems and delivery marketplaces, with its own integration library and a partnership with ItsaCheckmate.',
    cover: 'articles/covers/how-does-onosys-integrate-with-every-point-of-sale-and-third-party-marketplace.jpg',
    video: 'https://www.youtube.com/watch?v=28aWm4VNjqM',
    summary: [
      'Here at Onosys we maintain our own library of POS (point-of-sale) integrations with a lot of our client base. But if you scan the technology landscape, you’ll find that there are hundreds of POS technologies to choose from.',
    ],
  },
  {
    slug: 'how-do-integration-capabilities-impact-online-ordering-platforms',
    title: 'How Do Integration Capabilities Impact Online Ordering Platforms?',
    seoTitle: 'How Integrations Impact Online Ordering Platforms',
    description: 'Why POS integration matters most for a web ordering platform, and which other integration capabilities a restaurant brand should look for.',
    cover: 'articles/covers/how-do-integration-capabilities-impact-online-ordering-platforms.jpg',
    video: 'https://www.youtube.com/watch?v=oTnOhIfhnf4',
    summary: [
      'A good web ordering platform should have strong integration capabilities in multiple areas.',
    ],
  },
  {
    slug: '4-things-to-consider-when-choosing-an-online-ordering-platform',
    title: '4 Things To Consider When Choosing An Online Ordering Platform',
    seoTitle: '4 Things to Consider When Choosing Online Ordering',
    description: 'Four factors for choosing an online ordering platform: profit, branding, data ownership and flexibility, and how each affects restaurant ROI.',
    cover: 'articles/covers/4-things-to-consider-when-choosing-an-online-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=82cwqnbLyCk',
    summary: [
      'There are four things you should consider when choosing an online ordering platform: profit, branding, data ownership, and flexibility.',
    ],
  },
  {
    slug: 'why-having-a-direct-channel-is-better-than-a-third-party-marketplace',
    title: 'Why Having A Direct Channel Is Better Than a Third Party Marketplace',
    seoTitle: 'Why a Direct Channel Beats Third Party Marketplaces',
    description: 'Why restaurant brands should invest in a direct ordering channel: marketplaces own your customers and their data, which limits your marketing and loyalty.',
    cover: 'articles/covers/why-having-a-direct-channel-is-better-than-a-third-party-marketplace.jpg',
    video: 'https://www.youtube.com/watch?v=7UR-HTWDs7I',
    summary: [
      'Every restaurant brand should invest in a direct channel. If you’re on a third party marketplace then those third party marketplaces own your customers and your customer data. Even though a customer is potentially buying food from your restaurant and having it delivered, that customer data is owned by the third party, not you.',
    ],
  },
  {
    slug: 'how-customizable-is-your-web-ordering-platform',
    title: 'How Customizable Is Your Web Ordering Platform?',
    description: 'How customizable the Onosys web ordering platform is, and how it lets restaurant brands make their own branding come through as strongly as possible.',
    cover: 'articles/covers/how-customizable-is-your-web-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=_hNvHPIppcg',
    summary: [
      'Customizability is one of the things that we\'ve always prided ourselves on here at Onosys. We encourage our clients to make sure their branding comes through as strongly as possible on our platform.',
    ],
  },
  {
    slug: 'what-metrics-should-i-track-in-my-web-ordering-platform-2',
    title: 'What Metrics Should I Track In My Web Ordering Platform?',
    seoTitle: 'Metrics to Track in Your Web Ordering Platform',
    description: 'The metrics to track in a web ordering platform, led by order volume, plus customer satisfaction and how easily guests complete an order.',
    cover: 'articles/covers/what-metrics-should-i-track-in-my-web-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=158g_6OiJY8',
    summary: [
      'The top metric you should be tracking in your web ordering platform is going to be order volume. Order volume, or your total number of transactions, is ultimately where your revenue is coming from.',
    ],
  },
  {
    slug: 'why-are-call-centers-important-to-restaurants',
    title: 'Why Are Call Centers Important To Restaurants?',
    description: 'Why call centers matter to restaurants: they capture phone orders missed during peak hours, and each missed call can cost $20 or more in lost revenue.',
    cover: 'articles/covers/why-are-call-centers-important-to-restaurants.jpg',
    video: 'https://www.youtube.com/watch?v=U3qv14QKdm0',
    summary: [
      'Call centers create a lot of efficiency for restaurants. We hear from many of our restaurant partners that they miss a lot of phone calls in the store during peak hours. If you\'re missing a phone call, that is a missed opportunity for revenue. Depending on your average check size, you might be missing out on $20 or more per missed call. This lost revenue can add up fast.',
    ],
  },
  {
    slug: 'whats-the-difference-between-a-restaurant-ordering-platform-and-a-point-of-sale-system',
    title: 'What’s The Difference Between A Restaurant Ordering Platform And A Point Of Sale System?',
    seoTitle: 'Restaurant Ordering Platform vs. Point of Sale',
    description: 'The difference between a restaurant online ordering platform and an in-store POS system, what each is built for, and how the two work together.',
    cover: 'articles/covers/whats-the-difference-between-a-restaurant-ordering-platform-and-a-point-of-sale-system.jpg',
    video: 'https://www.youtube.com/watch?v=UvVF-PJJNc0',
    summary: [
      'In the traditional restaurant business model, restaurants need technology inside of their store to take orders from their customers coming up to a counter, or if they need to punch in orders that come in over the phone. This in-store ordering technology is the POS (point of sale) system.',
    ],
  },
  {
    slug: 'how-much-does-a-restaurant-online-ordering-platform-cost',
    title: 'How Much Does A Restaurant Online Ordering Platform Cost?',
    seoTitle: 'How Much Does Restaurant Online Ordering Cost?',
    description: 'What a restaurant online ordering platform costs: why pricing varies with brand size and cost structure, and why to see it as a revenue-generating investment.',
    cover: 'articles/covers/how-much-does-a-restaurant-online-ordering-platform-cost.jpg',
    video: 'https://www.youtube.com/watch?v=cZaP0L8zgdw',
    summary: [
      'This is one of the most common questions that restaurant brands have, and for good reason. As an operator, you always have to look at cost. But because there are different cost structures available and costs scale with the size of your restaurant business, it’s difficult to generalize what an online ordering platform will run you, even on average.',
    ],
  },
  {
    slug: 'what-can-a-digital-ordering-platform-connect-or-integrate-with',
    title: 'What Can A Digital Ordering Platform Connect Or Integrate With?',
    seoTitle: 'What Can a Digital Ordering Platform Integrate With',
    description: 'What a digital ordering platform can integrate with, including POS systems through APIs, and the trade-offs that come with connecting different technologies.',
    cover: 'articles/covers/what-can-a-digital-ordering-platform-connect-or-integrate-with.jpg',
    video: 'https://www.youtube.com/watch?v=3I2msGetr58',
    summary: [
      'In the digital ordering world all software exists “in the cloud” and it seems like a simple process to be able to make that software do, and integrate with, whatever we want it to. But when it comes to integrating different technologies, there\'s always two sides to the coin.',
    ],
  },
  {
    slug: 'at-what-scale-does-it-make-sense-to-have-a-custom-online-ordering-platform-2',
    title: 'At What Scale Does It Make Sense to Have a Custom Online Ordering Platform?',
    seoTitle: 'When a Custom Online Ordering Platform Makes Sense',
    description: 'When a custom online ordering platform pays off: why Onosys looks at transaction value as well as location count, from 10 locations to enterprise brands.',
    cover: 'articles/covers/at-what-scale-does-it-make-sense-to-have-a-custom-online-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=iEoZmh61coQ',
    summary: [
      'While Onosys is typically an enterprise level platform that serves businesses with 50 or more locations, we also have a number of brands that manage 10, 20, or 30 locations. And even these smaller businesses are seeing huge returns on their investments in a custom online ordering platform.',
    ],
  },
  {
    slug: 'how-will-a-web-ordering-platform-affect-in-house-orders',
    title: 'How Will A Web Ordering Platform Affect In-House Orders?',
    seoTitle: 'How a Web Ordering Platform Affects In-House Orders',
    description: 'How a web ordering platform affects in-house orders as COVID-19 reduced dine-in, and why a restaurant’s own online ordering became strategically important.',
    cover: 'articles/covers/how-will-a-web-ordering-platform-affect-in-house-orders.jpg',
    video: 'https://www.youtube.com/watch?v=J6LKRADK0ks',
    summary: [
      'In dealing with COVID-19, many restaurants have had to deal with their dining-in services being either significantly reduced or shut down completely. The only way customers can get food from those restaurants is through an online ordering platform or calling-in for their take-out options.',
    ],
  },
  {
    slug: 'whats-the-financial-advantage-of-a-restaurant-ordering-platform',
    title: 'What’s The Financial Advantage Of A Restaurant Ordering Platform?',
    seoTitle: 'Financial Advantage of an Ordering Platform',
    description: 'The financial advantage of a restaurant ordering platform: how orders flow into your POS and how a central place to drive customers supports revenue goals.',
    cover: 'articles/covers/whats-the-financial-advantage-of-a-restaurant-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=wMxM9lM5eyU',
    summary: [
      'Having an online ordering platform is very beneficial for almost any restaurant brand. Having a platform gives you a centrally located place to drive customers to so that you can better drive revenue and meet your financial goals.',
    ],
  },
  {
    slug: 'does-a-restaurant-ordering-platform-increase-revenue',
    title: 'Does A Restaurant Ordering Platform Increase Revenue?',
    seoTitle: 'Does a Restaurant Ordering Platform Boost Revenue?',
    description: 'How a restaurant online ordering platform can lift revenue, from using marketplaces for awareness to moving guests onto your own branded ordering site.',
    cover: 'articles/covers/does-a-restaurant-ordering-platform-increase-revenue.jpg',
    video: 'https://www.youtube.com/watch?v=W3wAY3X4UEQ',
    summary: [
      'Digital online ordering platforms can have a large impact on revenue. There are many different ways you can capitalize on this. One common strategy is to use third-party marketplaces to help make customers aware that (1) you offer takeout food and (2) that you are getting in the digital space.',
    ],
  },
  {
    slug: 'how-is-payment-processing-managed-on-the-web-ordering-platform',
    title: 'How Is Payment Processing Managed on the Web Ordering Platform?',
    seoTitle: 'How Payment Processing Works on Web Ordering',
    description: 'How Onosys manages payment processing on its web ordering platform as a PCI Level 1 company, with credit card and gift card integrations and custom set-ups.',
    cover: 'articles/covers/how-is-payment-processing-managed-on-the-web-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=-_hl7Fndz_4',
    summary: [
      'Onosys is a PCI (Payment Card Industry) Level 1 company which is the highest and most stringent of the PCI Data Security Standards. We protect the security of both credit card and cardholder data for both e-commerce and in-store transactions.',
    ],
  },
  {
    slug: 'what-are-common-issues-when-onboarding-a-web-ordering-platform',
    title: 'What Are Common Issues When Onboarding A Web Ordering Platform?',
    seoTitle: 'Common Issues Onboarding a Web Ordering Platform',
    description: 'Common issues when onboarding a web ordering platform, mainly training restaurant staff on orders and lead times, and how Onosys supports the transition.',
    cover: 'articles/covers/what-are-common-issues-when-onboarding-a-web-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=YD4aj_fFRPA',
    summary: [
      'Onboarding a new brand can be a rewarding experience for both us and the restaurant owner. When implementing this kind of project, we get to work closely with the owners and their staff to train them on the online ordering process.',
    ],
  },
  {
    slug: 'how-long-does-it-take-to-get-a-web-ordering-platform-up-and-running-and-what-are-the-stages',
    title: 'How Long Does It Take To Get A Web Ordering Platform Up And Running, And What Are The Stages?',
    seoTitle: 'How Long Does Web Ordering Take to Launch?',
    description: 'How long it takes to launch a web ordering platform, from about a week for a simple one to a couple of months for a full system, and the stages involved.',
    cover: 'articles/covers/how-long-does-it-take-to-get-a-web-ordering-platform-up-and-running-and-what-are-the-stages.jpg',
    video: 'https://www.youtube.com/watch?v=RZJgto7boRY',
    summary: [
      'Whether you are a small eatery or a large restaurant chain, a web ordering platform will give you access to new customers, increase your takeout business and improve your profit margin. Putting together a successful web ordering platform, however, requires lots of planning, design and white labeling to get the branding just right.',
    ],
  },
  {
    slug: 'how-is-the-restaurant-industry-coping-adjusting-changing-due-to-covid-19',
    title: 'How Is The Restaurant Industry Coping, Adjusting, Changing, Due To COVID-19?',
    seoTitle: 'How the Restaurant Industry Is Changing in COVID-19',
    description: 'How COVID-19 changed the restaurant industry, with dine-in closed, takeout as the main revenue source and digital ordering growing rapidly.',
    cover: 'articles/covers/how-is-the-restaurant-industry-coping-adjusting-changing-due-to-covid.jpg',
    summary: [
      'The restaurant industry has changed forever due to COVID-19. Every single restaurant on the planet has been forced to rapidly understand that their digital technology presence is of paramount importance right now.',
    ],
  },
  {
    slug: 'what-does-a-restaurant-need-to-do-to-set-up-an-online-ordering-platform',
    title: 'What Does A Restaurant Need To Set Up An Online Ordering Platform?',
    seoTitle: 'What a Restaurant Needs to Set Up Online Ordering',
    description: 'What a restaurant needs to set up an online ordering platform, covering the marketing, operations and legal sides of planning and launching it.',
    cover: 'articles/covers/what-does-a-restaurant-need-to-do-to-set-up-an-online-ordering-platform.jpg',
    summary: [
      'A restaurant online ordering platform can greatly increase your restaurant’s revenue by making it quick and convenient for customers to place orders. Setting up an online ordering platform will involve many facets of your business including marketing, operations and legal.',
    ],
  },
  {
    slug: 'what-is-a-restaurant-online-ordering-platform',
    title: 'What Is A Restaurant Online Ordering Platform?',
    description: 'What a restaurant online ordering platform is, what order and customer details it collects, and how it accepts orders from your website or a third-party vendor.',
    cover: 'articles/covers/what-is-a-restaurant-online-ordering-platform.jpg',
    summary: [
      'A restaurant online ordering platform is a system that allows restaurants to take orders from customers online. With it you can collect customer data and everything that is needed for the order including customer name, contact information and pickup instructions. It can accept orders directly from your website or a third-party vendor.',
    ],
  },
  {
    slug: 'what-factors-drive-revenue-on-a-digital-ordering-platform',
    title: 'What Factors Drive Revenue On A Digital Ordering Platform?',
    seoTitle: 'What Drives Revenue on a Digital Ordering Platform',
    description: 'The factors that drive revenue on a restaurant digital ordering platform, starting with customer confidence and trust in who they share card details with.',
    cover: 'articles/covers/what-factors-drive-revenue-on-a-digital-ordering-platform.jpg',
    video: 'https://www.youtube.com/watch?v=LvIeLCCPIxA',
    summary: [
      'Implementing a digital ordering platform system for your restaurant is a smart way to bring in new customers and increase revenue. It lets you introduce yourself to consumers that otherwise may have never heard of you. But there are a few things that you must do to make it work for you.',
    ],
  },
  {
    slug: 'how-does-a-direct-restaurant-ordering-platform-relate-to-a-3rd-party-delivery',
    title: 'How Does A Direct Restaurant Ordering Platform Relate to A 3rd Party Delivery?',
    seoTitle: 'Direct Ordering Platforms and 3rd Party Delivery',
    description: 'How a direct restaurant ordering platform relates to third party delivery, and how a white-labeled platform stays consistent with your brand.',
    cover: 'articles/covers/how-does-a-direct-restaurant-ordering-platform-relate-to-a-3rd-party-delivery.jpg',
    video: 'https://www.youtube.com/watch?v=UslTSv0RXA0',
    summary: [
      'Restaurants worldwide are looking for new ways to get customers in the door. One way of doing this is with taking online orders and offering food delivery services. As the lives of consumers become busier and more complicated, these services are paramount to the success of both local eateries and restaurant chains.',
    ],
  },
]
