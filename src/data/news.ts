/**
 * Onosys news: the announcements on the live onosys.com/news, word for word (read 2026-12-21), newest first.
 * Each article's text is in articles/news/ (articles.ts).
 */
export interface NewsArticle {
  /** The article's address, the same as on the live onosys.com: /news/<slug>. */
  slug: string
  title: string
  /** For the tab and search results, where the title with " | Onosys" would pass 60 characters. */
  seoTitle?: string
  /** For search results: 120 to 160 characters, written for this site from the article. */
  description: string
  /** YYYY-MM-DD, as the live index dates it. */
  date: string
  /** The summary on the live index. One article has none there. */
  summary?: string
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'onosys-expands-integration-ecosystem-bringing-more-choice-to-growing-restaurant-brands',
    title: 'Onosys Expands Integration Ecosystem, Bringing More Choice to Growing Restaurant Brands',
    seoTitle: 'Onosys Expands Its Integration Ecosystem',
    description: 'Onosys announced new and upcoming integrations across POS, payments, loyalty, delivery, catering and gift cards for growing multi-unit restaurant brands.',
    date: '2026-09-16',
    summary: 'New and upcoming integrations across POS, payments, loyalty, delivery, catering, and gift cards give multi-unit brands greater flexibility to build the technology stack that fits their business.',
  },
  {
    slug: 'onosys-promotes-chris-anderle-to-ceo-president-to-lead-next-phase-of-growth',
    title: 'Onosys Promotes Chris Anderle to CEO & President to Lead Next Phase of Growth',
    seoTitle: 'Onosys Promotes Chris Anderle to CEO & President',
    description: 'Chris Anderle has been promoted to Chief Executive Officer and President of Onosys as it enters its next stage of growth, with 25+ years of leadership.',
    date: '2026-04-28',
    summary: 'Onosys, the leading provider of online ordering solutions for multi-unit restaurant brands, today announced the promotion of Chris Anderle to Chief Executive Officer and President as the company enters its next stage of growth.',
  },
  {
    slug: 'onosys-announces-key-board-appointments-and-strategic-advisory-council-to-support-company-relaunch',
    title: 'Onosys Announces Key Board Appointments and Strategic Advisory Council to Support Company Relaunch',
    seoTitle: 'Onosys Names Board Members and Advisory Council',
    description: 'Onosys announced several board appointments, including Chris Lybeer as Chairman, and a new Strategic Advisory Council as part of its broader business relaunch.',
    date: '2026-02-17',
    summary: 'Onosys, a leading provider of online ordering solutions for multi-unit restaurant brands, today announced several key board appointments and the formation of a Strategic Advisory Council as part of a broader relaunch of the business.',
  },
  {
    slug: 'onosys-achieves-certification-for-production-use-with-qu-launches-seamless-enterprise-integration',
    title: 'Onosys Achieves Certification for Production Use with Qu, Launches Seamless Enterprise Integration',
    seoTitle: 'Onosys Certified for Production Use with Qu',
    description: 'Onosys is certified for production use with Qu. The bi-directional integration syncs Qu’s native menu to in-store, first-party and marketplace ordering.',
    date: '2026-01-13',
    summary: 'Onosys, a leading provider of enterprise digital ordering solutions for fast casual and quick-service restaurant (QSR) brands, today announced its official certification and production-ready integration with Qu, the unified commerce platform for enterprise restaurant operators.',
  },
  {
    slug: 'onosys-expands-partner-ecosystem-with-new-integrations-across-pos-loyalty-delivery-and-payments',
    title: 'Onosys Expands Partner Ecosystem with New Integrations Across POS, Loyalty, Delivery, and Payments',
    seoTitle: 'Onosys Adds Integrations Across POS and Payments',
    description: 'Onosys expanded its partner ecosystem with new POS, loyalty, delivery and payment integrations, including Cluster and Fishbowl, for 60+ in total.',
    date: '2025-09-11',
  },
  {
    slug: 'onosys-integrates-with-cartwheel-to-expand-last-mile-delivery-capabilities',
    title: 'Onosys Integrates with Cartwheel to Expand Last-Mile Delivery Capabilities',
    seoTitle: 'Onosys Integrates with Cartwheel for Delivery',
    description: 'Cartwheel’s hybrid delivery platform now works with Onosys, letting restaurants balance in-house drivers with more than 50 third-party delivery providers.',
    date: '2025-09-03',
    summary: 'Onosys Integrates with Cartwheel to Expand Last-Mile Delivery Capabilities. Partnership reflects growing restaurant trend toward first-party delivery with hybrid flexibility',
  },
  {
    slug: 'onosys-chosen-as-official-order-management-partner-by-one-goal-consulting-in-response-to-evolving-market-demands',
    title: 'Onosys Chosen as Official Order Management Partner by One Goal Consulting in Response to Evolving Market Demands',
    seoTitle: 'Onosys Chosen as One Goal Consulting Partner',
    description: 'One Goal Consulting selected Onosys as its exclusive Order Management partner, an announcement made at the 2025 National Restaurant Show in Chicago.',
    date: '2025-05-21',
    summary: 'Onosys has been selected as the exclusive Order Management partner by One Goal Consulting (OGC), a leading advisory group representing best-in-class restaurant technology vendors. The announcement was made at the 2025 National Restaurant Show, solidifying Onosys’s position within OGC’s product representation portfolio.',
  },
  {
    slug: 'onosys-partners-with-beggars-pizza-to-serve-up-seamless-ordering-solutions',
    title: 'Onosys Partners with Beggars Pizza to Serve Up Seamless Ordering Solutions',
    seoTitle: 'Onosys Partners with Beggars Pizza on Ordering',
    description: 'Beggars Pizza, a family-owned chain, launched Onosys call center technology and adopted its marketplace solution, which sends orders straight to the POS.',
    date: '2025-03-25',
    summary: 'Onosys, a leading enterprise platform for restaurant digital ordering, has partnered with Beggars Pizza, a family-owned Italian restaurant chain celebrated for laying it on thick, to elevate its guest experience through innovative call center and marketplace management solutions.',
  },
  {
    slug: 'fishbowl-and-onosys-announce-strategic-partnership-to-elevate-restaurant-marketing-and-online-ordering',
    title: 'Fishbowl and Onosys Announce Strategic Partnership to Elevate Restaurant Marketing and Online Ordering',
    seoTitle: 'Fishbowl and Onosys Announce Strategic Partnership',
    description: 'Fishbowl and Onosys announced a partnership that pairs Fishbowl’s guest relationship management, loyalty and marketing tools with Onosys online ordering.',
    date: '2025-03-19',
    summary: 'Fishbowl, the leading provider of data-driven marketing solutions for the restaurant industry, and Onosys, a premier online ordering platform, are proud to announce a strategic partnership. Our combined expertise makes us confident that this partnership will help restaurant brands drive customer engagement and maximize revenue.',
  },
  {
    slug: 'onosys-expands-digital-ordering-capabilities-with-advanced-management-tools-for-third-party-marketplaces',
    title: 'Onosys Expands Digital Ordering Capabilities with Advanced Management Tools for Third-Party Marketplaces',
    seoTitle: 'Onosys Adds Third-Party Marketplace Tools',
    description: 'Onosys released a product version for managing menus, orders and analytics across marketplaces such as DoorDash, Uber Eats, Grubhub and SkipTheDishes.',
    date: '2024-08-23',
    summary: 'Onosys is proud to announce the release of its latest product version, designed to empower restaurant brands in efficiently managing menus, orders, and analytics across third-party marketplaces.',
  },
  {
    slug: 'onosys-partners-with-winking-lizard-tavern-to-provide-digital-ordering',
    title: 'Onosys Partners with Winking Lizard Tavern to Provide Digital Ordering',
    seoTitle: 'Onosys Partners with Winking Lizard Tavern',
    description: 'Winking Lizard Tavern and Onosys announced a partnership for digital ordering and a smoother off-premises guest experience, integrated with the POS.',
    date: '2024-08-22',
    summary: 'Winking Lizard Tavern, a growing regional restaurant brand that "specializes in all things food and beer", and Onosys, a premier enterprise platform for restaurant digital ordering, today announced their partnership to elevate its off-premises guest experience.',
  },
  {
    slug: 'onosys-partners-with-pizza-ranch-inc-to-provide-digital-ordering',
    title: 'Onosys Partners with Pizza Ranch, Inc to Provide Digital Ordering',
    seoTitle: 'Onosys Partners with Pizza Ranch for Ordering',
    description: 'Pizza Ranch and Onosys announced a digital ordering partnership, with POS, loyalty, payments, gift card and delivery integrations for off-premises guests.',
    date: '2024-08-01',
    summary: 'Pizza Ranch, a growing restaurant franchise that specializes in pizza and chicken, and Onosys, a premier enterprise platform for restaurant digital ordering, today announced their partnership to elevate its off-premises guest experience.',
  },
  {
    slug: 'onosys-announces-dan-wegiel-as-chairman-of-the-board',
    title: 'Onosys Announces Dan Wegiel as Chairman of the Board',
    seoTitle: 'Onosys Announces Dan Wegiel as Board Chairman',
    description: 'Onosys named Dan Wegiel, a former Panera Bread EVP and Chief Growth & Strategy Officer, Chairman of the Board, focused on partnerships and products.',
    date: '2022-03-10',
    summary: 'Onosys is pleased to announce Dan Wegiel, former Panera Bread EVP and Chief Growth & Strategy Office, as Chairman of the Board focusing on Onosys’s strategic partnerships and products.',
  },
  {
    slug: 'onosys-welcomes-rick-lamy-as-strategic-advisor',
    title: 'Onosys Welcomes Rick Lamy as Strategic Advisor',
    description: 'Rick Lamy, who ran sales for over 35 years at technology companies including Toast, MICROS and NCR, joins Onosys as a Strategic Advisor.',
    date: '2021-06-01',
    summary: 'Rick Lamy has over 35 years of experience running sales operations for leading technology in both early stage venture backed companies, most recently at Toast, as well as established Fortune 500 companies with MICROS and NCR.',
  },
  {
    slug: 'roark-capital-acquires-nothing-bundt-cakes',
    title: 'Roark Capital Acquires Nothing Bundt Cakes',
    description: 'Roark Capital acquired Nothing Bundt Cakes, its 29th restaurant acquisition and 92nd franchise or multi-location brand investment, with terms not disclosed.',
    date: '2021-05-20',
    summary: 'Roark Capital is making another sweet deal. This time, the sprawling private equity firm acquired Nothing Bundt Cakes, its 29th restaurant acquisition and its 92nd franchise or multi-location brand investment.',
  },
  {
    slug: 'onosys-welcomes-scott-fagan-as-senior-sales-executive',
    title: 'Onosys, The Premier Restaurant Digital Ordering Platform, Welcomes Scott Fagan as Senior Sales Executive',
    seoTitle: 'Onosys Welcomes Scott Fagan to Its Sales Team',
    description: 'Scott Fagan, with 20 years in enterprise software sales, has joined the Onosys sales team as Senior Sales Executive for the North American market.',
    date: '2021-05-19',
    summary: 'Onosys, the enterprise platform for restaurant digital ordering, is thrilled to announce that Scott Fagan has joined its sales team as Senior Sales Executive for the North American market.',
  },
  {
    slug: 'congratulations-to-jacks-on-their-200th-location-in-louisville-mississippi',
    title: 'Congratulations to Jack’s on Their 200th Location in Louisville, Mississippi',
    seoTitle: 'Jack’s Opens 200th Location in Louisville, MS',
    description: 'Onosys client Jack’s Family Restaurants opened its 200th company-owned restaurant in Louisville, Mississippi, on May 5, 2021, with an opening event.',
    date: '2021-05-12',
    summary: 'Onosys client, Jack’s Family Restaurants (Jack’s), opened their 200th company-owned restaurant in Louisville, Mississippi, on May 5, 2021.',
  },
  {
    slug: 'onosys-welcomes-former-panera-bread-executive-dan-wegiel-to-board-of-directors',
    title: 'Onosys Welcomes Former Panera Bread Executive Dan Wegiel to Board of Directors',
    seoTitle: 'Onosys Welcomes Dan Wegiel to Board of Directors',
    description: 'Dan Wegiel, former Panera Bread EVP and Chief Growth & Strategy Officer, has joined the Onosys Board of Directors, bringing delivery and catering expertise.',
    date: '2021-05-06',
    summary: 'Onosys is pleased to announce Dan Wegiel, former Panera Bread EVP and Chief Growth & Strategy Officer, has joined our Board of Directors.',
  },
  {
    slug: 'tattle-continues-to-empower-restaurant-operators-with-its-new-onosys-integration',
    title: 'Tattle Continues to Empower Restaurant Operators With Its New Onosys Integration',
    seoTitle: 'Tattle Launches New Onosys Integration',
    description: 'Tattle and Onosys announced an integration that tracks guest feedback across ordering channels, with Gold Star Chili the first brand to use it.',
    date: '2021-05-04',
    summary: 'Tattle, the innovator in the customer experience improvement (CXI) category, and Onosys, a premier platform for restaurant digital ordering, today announced an integration that enables mutually partnered restaurants to elevate the off-premises guest experience.',
  },
  {
    slug: 'onosys-and-itsacheckmate-integrate-technologies-to-provide-advanced-enterprise-restaurant-ordering-solutions',
    title: 'Onosys and ItsaCheckmate Integrate Technologies to Provide Advanced Enterprise Restaurant Ordering Solutions',
    seoTitle: 'Onosys and ItsaCheckmate Integrate Technologies',
    description: 'Onosys and ItsaCheckmate announced a partnership to connect the Onosys ordering platform to 40+ POS systems through the ItsaCheckmate integration network.',
    date: '2020-09-01',
    summary: 'Onosys, the premier platform for restaurant digital ordering and ItsaCheckmate, the leader in end-to-end integrations between POS systems, third party delivery and ordering platforms today announced a partnership to integrate the Onosys ordering platform across 40+ POSs through the ItsaCheckmate network. Onosys will continue its focus and development efforts to create new product features that enable restaurant brands to drive more volume through its direct online ordering channel. The partnership is committed to providing the best restaurant solutions and consumer experience available in the marketplace.',
  },
]
