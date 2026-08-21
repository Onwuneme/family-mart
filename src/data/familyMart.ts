export const business = {
  name: 'Family Mart',
  instagram: 'https://www.instagram.com/familymart_ng/',
  phone: null as string | null,
  email: null as string | null,
  address: null as string | null,
  openingHours: null as string | null,
  whatsapp: null as string | null,
  logo: '/familg-mart-logo.png',
  colors: {
    primary: '#0b6e4f',
    accent: '#f6b042',
    neutral: '#111827'
  }
}

export const categories = [
  {
    id: 'fresh-produce',
    name: 'Fresh Produce',
    description: 'Farm-fresh fruits and vegetables',
    image: '/images/category-groceries.jpg'
  },
  {
    id: 'fruits',
    name: 'Fruits',
    description: 'Seasonal and exotic fruits',
    image: '/images/happy-customer.jpg'
  },
  {
    id: 'vegetables',
    name: 'Vegetables',
    description: 'Leafy greens and garden vegetables',
    image: '/images/foodstuff.jpg'
  },
  {
    id: 'meat-seafood',
    name: 'Meat & Seafood',
    description: 'Fresh cuts and premium seafood',
    image: '/images/category-foodstuff.jpg'
  },
  {
    id: 'bakery',
    name: 'Bakery',
    description: 'Freshly baked bread and pastries',
    image: '/groceries(1).jpg'
  },
  {
    id: 'dairy',
    name: 'Dairy',
    description: 'Milk, cheese, and dairy products',
    image: '/beverages-1.jpg'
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
    id: 'household',
    name: 'Household',
    description: 'Cleaning and home essentials',
    image: '/perfume.jpg'
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    description: 'Health, beauty and wellness',
    image: '/wine.jpg'
  }
]

export const products = [
  {
    id: 'demo-1',
    name: 'Premium Rice',
    category: 'Groceries',
    image: '/images/category-groceries.jpg',
    price: 4500,
    badge: 'Best Seller',
    rating: 5
  },
  {
    id: 'demo-2',
    name: 'Natural Spring Water',
    category: 'Beverages',
    image: '/images/category-beverages.jpg',
    price: 800,
    badge: 'Popular',
    rating: 4
  },
  {
    id: 'demo-3',
    name: 'Crunchy Chips',
    category: 'Snacks',
    image: '/images/category-snacks.jpg',
    price: 1200,
    badge: 'New',
    rating: 4
  },
  {
    id: 'demo-4',
    name: 'Foodstuff Essentials',
    category: 'Foodstuff',
    image: '/images/category-foodstuff.jpg',
    price: 3200,
    rating: 5
  },
  {
    id: 'demo-5',
    name: 'Fresh Vegetables Pack',
    category: 'Vegetables',
    image: '/images/foodstuff.jpg',
    price: 1500,
    badge: 'Fresh',
    rating: 5
  },
  {
    id: 'demo-6',
    name: 'Bakery Combo',
    category: 'Bakery',
    image: '/groceries(1).jpg',
    price: 2500,
    rating: 4
  },
  {
    id: 'demo-7',
    name: 'Dairy Selection',
    category: 'Dairy',
    image: '/beverages-1.jpg',
    price: 3800,
    badge: 'Limited',
    rating: 4
  },
  {
    id: 'demo-8',
    name: 'Household Pack',
    category: 'Household',
    image: '/perfume.jpg',
    price: 5200,
    rating: 4
  }
]

export const promotions = [
  {
    id: 'promo-1',
    title: 'Weekend Deals',
    description: 'Get up to 30% off on selected grocery essentials this weekend only.',
    image: '/images/happy-customer.jpg',
    badge: '30% OFF',
    validUntil: null
  },
  {
    id: 'promo-2',
    title: 'Fresh Deals',
    description: 'Fresh produce straight from the farm at unbeatable prices.',
    image: '/images/foodstuff.jpg',
    badge: 'FRESH',
    validUntil: null
  },
  {
    id: 'promo-3',
    title: 'Buy More Save More',
    description: 'Buy 2 get 1 free on all snack items this week.',
    image: '/images/category-snacks.jpg',
    badge: 'B2G1 FREE',
    validUntil: null
  },
  {
    id: 'promo-4',
    title: 'Limited Time Offers',
    description: 'Exclusive in-store deals on beverages and personal care.',
    image: '/images/customer.jpg',
    badge: 'LIMITED',
    validUntil: null
  }
]

export const services = [
  {
    id: 'in-store',
    title: 'In-Store Shopping',
    description: 'Browse our aisles and hand-pick the freshest products.',
    icon: 'M3 7h18M3 12h18M3 17h18'
  },
  {
    id: 'online',
    title: 'Online Shopping',
    description: 'Order from the comfort of your home with easy checkout.',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
  },
  {
    id: 'pickup',
    title: 'Pickup',
    description: 'Order online and pick up at your convenience.',
    icon: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4'
  },
  {
    id: 'delivery',
    title: 'Delivery',
    description: 'Fast delivery straight to your doorstep.',
    icon: 'M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0'
  },
  {
    id: 'offers',
    title: 'Special Offers',
    description: 'Enjoy exclusive discounts and loyalty rewards.',
    icon: 'M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7'
  },
  {
    id: 'support',
    title: 'Customer Support',
    description: 'Friendly support team ready to help anytime.',
    icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z'
  }
]

export const testimonials = [
  {
    id: 't1',
    name: 'Adebayo Johnson',
    role: 'Loyal Customer',
    text: 'Family Mart has completely changed how I shop. The produce is always fresh, and the staff is incredibly friendly. I visit every weekend!',
    avatar: '/images/customer.jpg',
    rating: 5
  },
  {
    id: 't2',
    name: 'Fatima Ibrahim',
    role: 'Verified Buyer',
    text: 'Best supermarket in the area. Great prices, wide variety, and the delivery service is super fast. Highly recommended!',
    avatar: '/images/happy-customer.jpg',
    rating: 5
  },
  {
    id: 't3',
    name: 'Chinedu Okafor',
    role: 'Regular Shopper',
    text: 'I love the quality of their products. From fresh vegetables to dairy, everything feels premium. The special offers are a nice bonus.',
    avatar: '/images/foodstuff.jpg',
    rating: 4
  },
  {
    id: 't4',
    name: 'Ngozi Eze',
    role: 'New Customer',
    text: 'First time visiting and I am impressed. Clean store, organized shelves, and helpful staff. Will definitely be coming back.',
    avatar: '/images/happy-customer.jpg',
    rating: 5
  }
]

export const stats = [
  { id: 'customers', label: 'Happy Customers', value: 12000, suffix: '+' },
  { id: 'products', label: 'Products Available', value: 5000, suffix: '+' },
  { id: 'years', label: 'Years of Service', value: 8, suffix: '' },
  { id: 'locations', label: 'Store Locations', value: 3, suffix: '' }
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
  {
    url: "https://www.instagram.com/familymart_ng/",
    image: "/images/category-groceries.jpg",
    type: "image",
  }
];
