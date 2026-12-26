import type { PagesCopy } from "./es";

// English copy for the service pages and the Beta Stroller case. Same facts as es.ts.
const en: PagesCopy = {
  labels: {
    home: "Home",
    breadcrumb: "Breadcrumb",
    includes: "What's included",
    questions: "Questions about this service.",
    seeCase: "Read the full case",
    seeDemo: "Try the demo",
    live: "See the live site",
    newTab: "(opens in a new tab)",
    published: "Live",
    demo: "Demo · fictional business, in Spanish",
  },
  services: {
    tienda: {
      meta: {
        title: "Custom online stores and booking sites",
        description:
          "Custom online stores and booking sites with catalog, calendar, payments and your own dashboard. First version in about 30 days, fixed quote before we start.",
        share: "Online stores and bookings with payment.",
      },
      name: "Online stores and bookings",
      title: "Custom online stores and bookings, payment included.",
      lead: "A website where customers choose, pay and get their confirmation without messaging you. I design and build it around how your business sells: by product, by day, by night or by appointment.",
      facts: [
        { label: "Timeline", value: "First version in about 30 days, live in 4 to 6 weeks from when I get the content" },
        { label: "Estimated price", value: "A simple store with payment links, from {tienda}" },
        { label: "Payments", value: "Stripe, PayPal or Mercado Pago" },
        { label: "At the end", value: "Domain, hosting and logins in your business's name" },
      ],
      includes: [
        { title: "A catalog that's easy to browse", text: "Products or services with photos, prices, options and stock, designed for phones first." },
        { title: "A calendar with real availability", text: "Customers only see open dates or times, and the price updates by day, night or quantity." },
        { title: "Online payment", text: "Stripe, PayPal or Mercado Pago, depending on your country and currency." },
        { title: "A dashboard to run it", text: "Stock, prices, coupons and bookings in one place, with a short user guide." },
        { title: "Complete orders", text: "Every purchase or booking arrives with all its details and, if you need it, a ready invoice." },
        { title: "More than one language", text: "If you sell to travelers or another country, the store and its dashboard can run in English and Spanish." },
      ],
      proof: {
        title: "Beta Stroller rents by the night, with a calendar and payment.",
        text: "Families traveling to Orlando pick a stroller, choose delivery and return days and see the total before they book. The calendar separates open days from sold-out ones.",
        alt: "Beta Stroller calendar showing available days, sold-out days and the total for the stay",
      },
      fit: {
        title: "Custom build or a platform like Shopify?",
        custom: {
          title: "Go custom if…",
          items: [
            "You sell by date, night or appointment, not just by unit.",
            "Your prices follow their own rules: season, quantity, delivery area.",
            "The store has to connect to a system you already use.",
          ],
        },
        ready: {
          title: "A platform is enough if…",
          items: [
            "You sell standard products with a fixed price and regular shipping.",
            "You need to be selling this very week.",
            "You'd rather pay a monthly fee and adapt to a template.",
          ],
        },
      },
      faqs: [
        {
          question: "How much does a custom online store cost?",
          answer:
            "As an estimate, from {tienda} for a simple store: Mercado Pago payment links, a content manager so you can make updates yourself and 3 months of maintenance. A booking calendar, stock, coupons and integrations add to that, depending on the project. With a short description I'll put together scope, timeline and a fixed quote before we start. Domain, hosting and payment provider fees are separate.",
        },
        {
          question: "Can I change prices and stock myself?",
          answer:
            "Yes. A simple store has a content manager to make updates; if it handles stock, coupons or bookings, it has a full dashboard. Both come with a user guide. If you'd rather not deal with it, there's optional monthly maintenance.",
        },
        {
          question: "Can it handle sales and bookings together?",
          answer: "Yes. Beta Stroller, for example, rents strollers by the night and adds accessories to the same order.",
        },
        {
          question: "I already have a store. Can it be moved?",
          answer:
            "I'll check what you're paying for, what data can come across (products, customers, orders) and whether it's worth moving at all. Whatever gets migrated is written into the proposal.",
        },
      ],
    },
    institucional: {
      meta: {
        title: "Custom business websites",
        description:
          "Custom websites that present your business, show up on Google and bring in inquiries. Original design, ready in 2 to 4 weeks, with a fixed quote upfront.",
        share: "A website that brings in inquiries.",
      },
      name: "Business websites",
      title: "A website that explains your business and brings in inquiries.",
      lead: "It shows what you do, where you are and how to reach you. I design and build it from scratch so anyone who finds you on Google or Instagram quickly gets what you offer and writes to you.",
      facts: [
        { label: "Timeline", value: "2 to 4 weeks from when I get the content" },
        { label: "Estimated price", value: "From {institucional}, with 2 months of maintenance" },
        { label: "Contact", value: "WhatsApp, email form and map" },
        { label: "At the end", value: "Domain, hosting and logins in your business's name" },
      ],
      includes: [
        { title: "Original design, not a template", text: "You approve the home page before any code is written, with two rounds of feedback." },
        { title: "A clear path", text: "What you do, who it's for, where you are and how to get in touch, in that order." },
        { title: "Fast on phones", text: "Designed for the phone first, and I measure how long it takes to load." },
        { title: "Contact in one tap", text: "WhatsApp, phone, map and opening hours in plain sight." },
        { title: "Ready for search engines", text: "Titles, descriptions, business details and a sitemap, so Google understands what you offer and where." },
        { title: "Bookings, if you need them", text: "A restaurant or a clinic can add table or appointment bookings to the same site." },
      ],
      proof: {
        title: "Brasa 27, a grill house with a menu and table bookings.",
        text: "The business is fictional and the whole site works: the menu by cut, how you like your steak, a step-by-step booking and how to get there.",
        alt: "Home page of the Brasa 27 demo, a fictional wood-fired grill house",
      },
      fit: {
        title: "Do you need a website, or is Instagram enough?",
        custom: {
          title: "Get a website if…",
          items: [
            "People look you up on Google and you have no page of your own.",
            "You keep answering the same things: prices, hours, directions.",
            "You want your information to live somewhere your business owns.",
          ],
        },
        ready: {
          title: "Social media is enough if…",
          items: [
            "You work by referral and don't need more inquiries.",
            "You're still figuring out what to offer.",
            "People already find you and write to you there.",
          ],
        },
      },
      faqs: [
        {
          question: "How much does a business website cost?",
          answer:
            "As an estimate, from {institucional}, with 2 months of maintenance included. The final price depends on how many sections it has, whether it needs bookings or more than one language, and what material you already have. With a short description I'll put together scope, timeline and a fixed quote before we start. Domain and hosting are separate.",
        },
        {
          question: "How long does it take to show up on Google?",
          answer:
            "Google has to discover the page and read it, which can take from days to weeks. I deliver it ready for that: fast, with clear titles and a sitemap. Your position also depends on the competition, and nobody can guarantee it.",
        },
        {
          question: "Can text and photos be changed later?",
          answer:
            "Yes. Depending on the project, the site has a dashboard to edit it or changes are covered by the optional monthly maintenance. We settle which one fits in the proposal.",
        },
      ],
    },
    sistema: {
      meta: {
        title: "Custom web systems for businesses",
        description:
          "Orders, stock, appointments and customers in a web system built for your business. First version in about 30 days, then it grows in stages. Fixed quote.",
        share: "Custom systems to run the business.",
      },
      name: "Custom systems",
      title: "A custom system, so you can stop chasing spreadsheets.",
      lead: "A private web app where your team records and checks what now lives across spreadsheets, notebooks and chats: orders, stock, appointments, customers. It runs in the browser, with a login for each person.",
      facts: [
        { label: "Timeline", value: "First version in about 30 days, then it grows in stages" },
        { label: "Price", value: "Depends on the scope of the first stage" },
        { label: "Connects to", value: "Payments, management systems and other services through APIs" },
        { label: "At the end", value: "Database, hosting and logins in your business's name" },
      ],
      includes: [
        { title: "Users and permissions", text: "Everyone signs in with their own account and sees what they need to." },
        { title: "Urgent things first", text: "A home dashboard with open orders, low stock and pending payments." },
        { title: "Everyone sees the same data", text: "What one person records shows up for the rest, on a computer or a phone." },
        { title: "Integrations", text: "With payment providers, with management systems like SAP or NetSuite and with other services through APIs." },
        { title: "Reports by period", text: "Sales, movements or appointments, ready to review and download." },
        { title: "Short stages", text: "We start with what saves the most time and add the rest once the first part is in use." },
      ],
      proof: {
        title: "Tolva, the dashboard of a coffee distributor.",
        text: "The company is fictional and the system works: sales, wholesale orders, counter, stock, purchasing, customers and reports, with sample data.",
        alt: "Dashboard of the Tolva demo with today's sales, open orders and low stock",
      },
      fit: {
        title: "Custom system or off-the-shelf software?",
        custom: {
          title: "Go custom if…",
          items: [
            "The way you work doesn't fit the software you've tried.",
            "The same data gets typed two or three times in different places.",
            "It has to connect to something you already use.",
          ],
        },
        ready: {
          title: "Off-the-shelf is enough if…",
          items: [
            "What you need is standard: invoicing, accounting, simple scheduling.",
            "There are few of you and a shared spreadsheet stays up to date.",
            "You have to start using it tomorrow.",
          ],
        },
      },
      faqs: [
        {
          question: "How much does a custom system cost?",
          answer:
            "It depends on how many screens, users and integrations the first stage needs. With a short description I'll put together scope, timeline and a fixed quote before we start.",
        },
        {
          question: "Can you bring in data from our spreadsheets?",
          answer:
            "Usually, yes. I'll review the spreadsheets or whatever your previous system exports, and the proposal will say what gets moved and what should be cleaned up first.",
        },
        {
          question: "What experience is behind it?",
          answer:
            "I've been writing software professionally since 2015: systems for banks in Uruguay, Argentina and the rest of Latin America, and consulting on management systems for companies in Latin America and the United States. Since 2025 I've been working independently as Ventisca.",
        },
        {
          question: "What if another team takes over later?",
          answer:
            "Hosting, database and logins are in your business's name. Source code and technical documentation for another team are quoted separately.",
        },
      ],
    },
  },
  case: {
    meta: {
      title: "Beta Stroller, online booking and payment",
      description:
        "The website I built for Beta Stroller, stroller rentals in Orlando: availability calendar, pricing by night, online payment and a bilingual dashboard.",
      share: "Beta Stroller: rentals with calendar and payment.",
    },
    name: "Beta Stroller",
    title: "Booking a stroller without sending a message.",
    lead: "Beta Stroller rents strollers to families visiting the Orlando parks and delivers them to their hotel. I built the whole website: catalog, calendar, booking, payment and the dashboard that runs the business.",
    facts: [
      { label: "Client", value: "Beta Stroller, Orlando, United States" },
      { label: "Work", value: "Store with bookings, online payment and dashboard" },
      { label: "Languages", value: "English and Spanish" },
    ],
    stepsTitle: "How a booking works.",
    steps: [
      {
        title: "Pick a model",
        text: "Single and double strollers are listed with photo and price. Further down, a table compares them, so there's no need to ask.",
        alt: "Beta Stroller catalog",
      },
      {
        title: "Choose delivery and return",
        text: "The calendar tells apart available days, sold-out days and days the business has blocked. Customers choose day and time, from 1 to 14 nights, and the total shows up beside it.",
        alt: "Beta Stroller calendar with delivery on November 16 and return on November 20",
      },
      {
        title: "Know the price",
        text: "The price comes from the number of nights: the longer the stay, the less each one costs. The full table is public, so nobody has to ask for a quote.",
        alt: "Beta Stroller price table by number of nights",
      },
      {
        title: "Fill in the details once",
        text: "Accommodation, delivery address and accessories sit next to the order summary. The business gets a complete booking, with the invoice ready.",
        alt: "Beta Stroller booking form next to the order summary",
      },
    ],
    behind: {
      title: "What you don't see.",
      text: "Behind it there's a dashboard in English and Spanish to manage stock, coupons and bookings. I don't show it because it holds the business's real data.",
      question: "Does your business also sell by date, night or appointment?",
      link: "How I build stores and bookings",
      phoneAlt: "A Beta Stroller product page on a phone",
    },
  },
};

export default en;
