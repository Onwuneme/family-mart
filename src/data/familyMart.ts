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

  /* Logo path - use existing asset in /public */
  logo: '/familg-mart-logo.png',

  /* Brand palette - replace with official values if available */
  colors: {
    primary: '#0b6e4f',
    accent: '#f6b042',
    neutral: '#111827'
  }
}

/* Product categories mapped to existing assets in /public */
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
  },
  {
    id: 'foodstuff',
    name: 'Foodstuff',
    description: 'Fresh and packaged food items',
    image: '/images/category-foodstuff.jpg'
  }
]

/* Products mapped to existing assets */
export const products = [
  {
    id: 'demo-1',
    name: 'Premium Rice (Demo)',
    category: 'Groceries',
    image: '/images/category-groceries.jpg',
    price: null
  },
  {
    id: 'demo-2',
    name: 'Natural Spring Water (Demo)',
    category: 'Beverages',
    image: '/images/category-beverages.jpg',
    price: null
  },
  {
    id: 'demo-3',
    name: 'Crunchy Chips (Demo)',
    category: 'Snacks',
    image: '/images/category-snacks.jpg',
    price: null
  },
  {
    id: 'demo-4',
    name: 'Foodstuff Essentials (Demo)',
    category: 'Foodstuff',
    image: '/images/category-foodstuff.jpg',
    price: null
  }
]

/* Promotions mapped to existing assets */
export const promotions = [
  {
    id: 'promo-1',
    title: 'Weekly Savings — Demo',
    description: 'Selected pantry essentials. Replace with real offer details.',
    image: '/images/happy-customer.jpg',
    validUntil: null
  }
]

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
    image: "/images/happy-customer.jpg",
    type: "image",
  },
  {
    url: "https://www.instagram.com/familymart_ng/",
    image: "/images/foodstuff.jpg",
    type: "image",
  },
  {
    url: "https://www.instagram.com/familymart_ng/",
    image: "/images/customer.jpg",
    type: "image",
  },
];
