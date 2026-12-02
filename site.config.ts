import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Cravory by Baraka",
  tagline: "Custom cakes and dessert tables in Scarborough, Toronto.",
  category: "Custom cakes",
  schemaType: "Bakery",
  area: "Scarborough, Toronto, ON",
  siteUrl: "https://cravory-by-baraka-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#7a9970" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Cakes in Scarborough",
    headline: "Custom cakes and dessert tables",
    subhead: "Cravory by Baraka makes custom celebration cakes and dessert tables in Scarborough, Toronto, including vintage piped cakes, themed cakes, and dessert spreads with cakesicles, mousse cups, tarts and more. Order by Instagram message.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/cravorybybaraka" },
    images: [
      { src: "/images/post-5.jpg", alt: "A navy blue Beauty and the Beast themed cake with red roses and a gold crown, by Cravory by Baraka", width: 1080, height: 1440 },
      { src: "/images/post-1.jpg", alt: "A white vintage piped cake with black bows and hearts, by Cravory by Baraka", width: 1080, height: 1440 },
      { src: "/images/post-9.jpg", alt: "A chocolate covered strawberry tower, by Cravory by Baraka", width: 1080, height: 1440 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Custom celebration cakes",
    "Vintage piping and themed cakes",
    "Dessert tables and sweet towers",
    "Scarborough, Toronto",
  ],

  about: {
    title: "Welcome to Cravory by Baraka",
    body: [
      "Cravory by Baraka is a Scarborough baker making custom cakes and desserts. Recent work includes vintage piped cakes, themed celebration cakes, and dessert tables styled with cakesicles, mousse cups, fruit tarts and sweet towers.",
      "Orders are taken by Instagram message.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A navy blue Beauty and the Beast themed cake with red roses and a gold crown, by Cravory by Baraka", width: 1080, height: 1440 },
  },

  menu: {
    label: "Menu",
    title: "Cakes and desserts",
    variant: "list",
    showPrices: false,
    priceNote: "Message for a quote on your date, flavour and design. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Cakes",
        items: [
          { name: "Custom celebration cakes", description: "Cakes for birthdays, engagements, Nikkah and receptions, and other celebrations." },
          { name: "Vintage piped cakes", description: "Cakes with vintage piping, often finished with berries or bows." },
          { name: "Themed cakes", description: "Custom themes, including character and floral designs." },
        ],
      },
      {
        title: "Dessert tables",
        items: [
          { name: "Dessert table spreads", description: "Styled dessert tables to go with the cake." },
          { name: "Mango mousse" },
          { name: "Oreo mousse" },
          { name: "Raspberry cheesecake" },
          { name: "Biscoff milk cake" },
          { name: "Fruit tarts" },
          { name: "Cakesicles" },
          { name: "Mini cupcakes" },
          { name: "Donuts" },
          { name: "Chocolate covered strawberry towers", description: "Berry towers, including mixed berry and chocolate covered strawberry towers." },
        ],
      },
    ],
    footnote: "Order by Instagram message.",
  },

  gallery: {
    title: "Recent cakes and desserts",
    items: [
      { src: "/images/post-5.jpg", width: 1080, height: 1440, alt: "A navy blue Beauty and the Beast themed cake with red roses and a gold crown, by Cravory by Baraka", caption: "A themed celebration cake", href: "https://www.instagram.com/p/Deqb4eIjuLc/" },
      { src: "/images/post-1.jpg", width: 1080, height: 1440, alt: "A white vintage piped cake with black bows and hearts, by Cravory by Baraka", caption: "A vintage piped cake", href: "https://www.instagram.com/p/DfjJj4TEcqx/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1440, alt: "A chocolate covered strawberry tower, by Cravory by Baraka", caption: "A chocolate covered strawberry tower", href: "https://www.instagram.com/p/DePIV5MEX32/" },
      { src: "/images/post-4.jpg", width: 1080, height: 1312, alt: "A vintage piped cake topped with raspberries, by Cravory by Baraka", caption: "Berries and vintage piping", href: "https://www.instagram.com/p/Dfh1eKckUfv/" },
      { src: "/images/post-8.jpg", width: 1080, height: 1440, alt: "A floral monogram cake beside a berry tower, by Cravory by Baraka", caption: "A cake and berry tower", href: "https://www.instagram.com/p/DePI0vPEZbp/" },
      { src: "/images/post-11.jpg", width: 1080, height: 1440, alt: "A two tier white cake with flowers, by Cravory by Baraka", caption: "A reception cake", href: "https://www.instagram.com/p/DdjlC7qERdc/" },
      { src: "/images/post-12.jpg", width: 1080, height: 1346, alt: "A three tier cake with greenery and pink flowers, by Cravory by Baraka", caption: "A floral celebration cake", href: "https://www.instagram.com/p/DdP_zlejOWB/" },
      { src: "/images/post-6.jpg", width: 1080, height: 1440, alt: "A two tier pink bow cake with a dessert table, by Cravory by Baraka", caption: "A cake and dessert table", href: "https://www.instagram.com/p/DeYPmm_DseY/" },
      { src: "/images/post-7.jpg", width: 1080, height: 1920, alt: "A dessert table with a cake, cakesicles and cups, by Cravory by Baraka", caption: "A dessert table", href: "https://www.instagram.com/reel/DeYOoowuEsV/" },
      { src: "/images/post-3.jpg", width: 1080, height: 1920, alt: "A mint vintage piped cake with a white bow, by Cravory by Baraka", caption: "A vintage piped cake", href: "https://www.instagram.com/reel/Dfh1v17xyrV/" },
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "A pink ruffled cake, by Cravory by Baraka", caption: "A custom pink cake", href: "https://www.instagram.com/reel/DfjI5M8RVv5/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "cravorybybaraka",
    embeds: ["https://www.instagram.com/p/DfjJj4TEcqx/", "https://www.instagram.com/p/Dfh1eKckUfv/", "https://www.instagram.com/p/DePI0vPEZbp/"],
  },

  order: {
    label: "How to order",
    title: "Order a cake",
    intro: "Send an Instagram message to enquire about a custom cake or dessert table.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Cravory by Baraka! I would like to order a cake.\nEvent date:\nNumber of servings:\nFlavour and design notes:\nPickup or delivery:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/cravorybybaraka" },
    ],
    note: "Scarborough, Toronto.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send an Instagram message with your date, serving size, and design ideas." },
    { q: "What do you make?", a: "Custom celebration cakes, including vintage piped and themed cakes, plus dessert tables with mousse cups, tarts, cakesicles, donuts and strawberry towers." },
    { q: "Where are you based?", a: "Scarborough, Toronto." },
  ],

  contact: {
    title: "Contact",
    area: "Scarborough, Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/cravorybybaraka/" },
    ],
  },

  seo: {
    title: "Cravory by Baraka | Custom cakes in Scarborough",
    description: "Scarborough custom cakes and dessert tables, including vintage piped cakes, themed cakes, cakesicles, tarts and strawberry towers. Order by Instagram message.",
    keywords: ["Cravory by Baraka", "custom cakes Scarborough", "dessert tables Toronto", "vintage cakes Scarborough"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
