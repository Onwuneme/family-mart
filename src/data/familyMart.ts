export const business = {
  name: 'Family Mart',
  /* Instagram URL verified from user's input */
  instagram: 'https://www.instagram.com/familymart_ng/',

  /*
    Contact details are NOT invented. Replace the nulls below with verified values.
    Keep them null if you want to prompt edits in the UI.
  */
  phone: null as string | null,
  email: null as string | null,
  address: null as string | null,
  openingHours: null as string | null,

  /* WhatsApp number - leave null if not verified */
  whatsapp: null as string | null,

  /* Logo path - replace with an uploaded logo in /public/logo.svg to use */
  logo: '/logo.svg',

  /* Brand palette - replace with official values if available */
  colors: {
    primary: '#0b6e4f', // premium green (replace if you have official values)
    accent: '#f6b042',
    neutral: '#111827'
  }
}

/* Product categories discovered or inferred from typical supermarket inventory — replace with real categories from Family Mart's posts */
export const categories = [
  {
    id: 'groceries',
    name: 'Groceries',
    description: 'Staples and pantry essentials',
    image: '/images/category-groceries.jpg'
  },
  {
    id: 'beverages',
    name: 'Beverages',
    description: 'Soft drinks, water and juices',
    image: '/images/category-beverages.jpg'
  },
  {
    id: 'snacks',
    name: 'Snacks',
    description: 'Chips, biscuits and treats',
    image: '/images/category-snacks.jpg'
  }
]

/* Products: price left null unless verified. These are demo entries — mark clearly in UI. */
export const products = [
  {
    id: 'demo-1',
    name: 'Premium Rice (Demo)',
    category: 'Groceries',
    image: '/images/product-rice.svg',
    price: null // null indicates not verified — replace with price or show 'View in store'
  },
  {
    id: 'demo-2',
    name: 'Natural Spring Water (Demo)',
    category: 'Beverages',
    image: '/images/product-water.svg',
    price: null
  },
  {
    id: 'demo-3',
    name: 'Crunchy Chips (Demo)',
    category: 'Snacks',
    image: '/images/product-snack.svg',
    price: null
  }
]

/* Promotions placeholder. Replace with verified offers or leave blank. */
export const promotions = [
  {
    id: 'promo-1',
    title: 'Weekly Savings — Demo',
    description: 'Selected pantry essentials. Replace with real offer details.',
    image: '/images/hero-pic1.jpg',
    validUntil: null
  }
]

/* Instagram posts: use public post URLs or keep empty. If you want automatic ingestion you need Meta API credentials (see README). */


type InstagramImagePost = {
  url: string;
  type: "image";
  image: string;
  video?: never;
};

type InstagramVideoPost = {
  url: string;
  type: "video";
  video: string;
  image?: never;
};

export type InstagramPost = InstagramImagePost | InstagramVideoPost;

export const instagramPosts: InstagramPost[] = [
  {
    url: "https://www.instagram.com/familymart_ng/",
    image: "/images/instagram/post1.jpg",
    type: "image",
  },
  {
    url: "https://www.instagram.com/familymart_ng/",
    image: "/images/instagram/post2.jpg",
    type: "image",
  },
  {
    url: "https://www.instagram.com/familymart_ng/",
    video: "/videos/instagram/reel1.mp4",
    type: "video",
  },
];