export const OUTLETS = [
  {
    id: 'madipakkam',
    name: 'Madipakkam (Main Branch)',
    address: 'No. 14, Bazaar Road, Madipakkam, Chennai - 600091',
    landmark: 'Opposite Shell Petrol Bunk',
    phone: '+91 98401 23456',
    hours: '10:30 AM - 11:00 PM',
    rating: 4.4,
    reviewsCount: 380,
    mapEmbedUrl: 'https://maps.google.com/maps?q=Snow+Cube+Madipakkam+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Snow+Cube+Madipakkam+Chennai',
    isMain: true
  },
  {
    id: 'velachery',
    name: 'Velachery Outlet',
    address: '100 Feet Bypass Road, Velachery, Chennai - 600042',
    landmark: 'Near Phoenix Marketcity',
    phone: '+91 98402 34567',
    hours: '11:00 AM - 11:30 PM',
    rating: 4.3,
    reviewsCount: 290,
    mapEmbedUrl: 'https://maps.google.com/maps?q=Snow+Cube+Velachery+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Snow+Cube+Velachery+Chennai',
    isMain: false
  },
  {
    id: 'ramapuram',
    name: 'Ramapuram Outlet',
    address: 'Mount Poonamallee High Rd, Ramapuram, Chennai - 600089',
    landmark: 'Near SRM University Gate 2',
    phone: '+91 98403 45678',
    hours: '11:00 AM - 11:00 PM',
    rating: 4.5,
    reviewsCount: 210,
    mapEmbedUrl: 'https://maps.google.com/maps?q=Snow+Cube+Ramapuram+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Snow+Cube+Ramapuram+Chennai',
    isMain: false
  },
  {
    id: 'alwarthirunagar',
    name: 'Alwarthirunagar Outlet',
    address: 'Arcot Road, Alwarthirunagar, Valasaravakkam, Chennai - 600087',
    landmark: 'Near Mega Mart',
    phone: '+91 98404 56789',
    hours: '11:00 AM - 11:00 PM',
    rating: 4.4,
    reviewsCount: 175,
    mapEmbedUrl: 'https://maps.google.com/maps?q=Snow+Cube+Alwarthirunagar+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Snow+Cube+Alwarthirunagar+Chennai',
    isMain: false
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Menu', icon: 'Sparkles' },
  { id: 'softies', name: 'Signature Softies', icon: 'IceCream' },
  { id: 'sundaes', name: 'Sundaes & Falooda', icon: 'GlassWater' },
  { id: 'burgers', name: 'Gourmet Burgers', icon: 'Burger' },
  { id: 'pizzas', name: 'Artisanal Pizzas', icon: 'Pizza' },
  { id: 'fries', name: 'Fries & Quick Bites', icon: 'UtensilsCrossed' },
  { id: 'shakes', name: 'Thick Shakes', icon: 'CupSoda' }
];

export const MENU_ITEMS = [
  // Signature Softies
  {
    id: 'sc-01',
    name: 'Triple Chocolate Softy Dip',
    category: 'softies',
    price: 89,
    originalPrice: 110,
    rating: 4.9,
    reviews: 142,
    isVeg: true,
    tag: 'Bestseller',
    description: 'Creamy Madagascar vanilla soft-serve twirled inside a crisp waffle cone, dipped in rich belgian dark chocolate & roasted almonds.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    options: {
      cones: ['Crispy Waffle Cone (Free)', 'Choco Dip Waffle Cone (+₹15)', 'Waffle Cup (+₹10)'],
      toppings: [
        { name: 'Crushed Oreo', price: 15 },
        { name: 'Roasted Cashews & Almonds', price: 20 },
        { name: 'Belgian Choco Dip', price: 20 },
        { name: 'Gummy Bears', price: 15 }
      ]
    }
  },
  {
    id: 'sc-02',
    name: 'Snowfall Strawberry Swirl',
    category: 'softies',
    price: 79,
    originalPrice: 95,
    rating: 4.8,
    reviews: 98,
    isVeg: true,
    tag: 'Trending',
    description: 'Double swirl softy infused with real Mahabaleshwar strawberry pulp, white chocolate drizzle & rainbow sprinkles.',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
    options: {
      cones: ['Crispy Waffle Cone (Free)', 'Choco Dip Waffle Cone (+₹15)', 'Waffle Cup (+₹10)'],
      toppings: [
        { name: 'Strawberry Drizzle', price: 15 },
        { name: 'White Choco Chips', price: 15 },
        { name: 'Rainbow Sprinkles', price: 10 }
      ]
    }
  },
  {
    id: 'sc-03',
    name: 'Salted Caramel Crunch Softy',
    category: 'softies',
    price: 99,
    originalPrice: 120,
    rating: 4.9,
    reviews: 115,
    isVeg: true,
    tag: 'Must Try',
    description: 'Rich milk softy layered with butterscotch caramel drizzle, butter crunchies, and sea-salt roasted peanuts.',
    image: 'https://images.unsplash.com/photo-1576506295286-5cda482453a2?auto=format&fit=crop&w=600&q=80',
    options: {
      cones: ['Crispy Waffle Cone (Free)', 'Choco Dip Waffle Cone (+₹15)', 'Waffle Cup (+₹10)'],
      toppings: [
        { name: 'Salted Caramel Shot', price: 20 },
        { name: 'Butterscotch Crunch', price: 15 }
      ]
    }
  },
  {
    id: 'sc-04',
    name: 'Matcha Green Tea Softy',
    category: 'softies',
    price: 109,
    originalPrice: 130,
    rating: 4.7,
    reviews: 64,
    isVeg: true,
    tag: 'Chef Special',
    description: 'Authentic Kyoto Uji matcha softy served in a charcoal waffle cone topped with toasted sesame & honey glaze.',
    image: 'https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=600&q=80',
    options: {
      cones: ['Charcoal Waffle Cone (Free)', 'Regular Waffle Cone (Free)'],
      toppings: [
        { name: 'Honey Glaze', price: 15 },
        { name: 'Boba Pearls', price: 25 }
      ]
    }
  },

  // Sundaes & Falooda
  {
    id: 'sc-05',
    name: 'Royal Kesar Pista Falooda',
    category: 'sundaes',
    price: 149,
    originalPrice: 175,
    rating: 4.9,
    reviews: 210,
    isVeg: true,
    tag: 'Bestseller',
    description: 'Traditional tall falooda layered with basil seeds (sabja), rose syrup, vermicelli, rich kesar pista ice cream, cashews, raisins, and cherry on top.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
    options: {
      sizes: ['Standard Glass (Free)', 'Jumbo Glass (+₹40)'],
      toppings: [
        { name: 'Extra Dry Fruits', price: 30 },
        { name: 'Extra Vanilla Scoop', price: 35 }
      ]
    }
  },
  {
    id: 'sc-06',
    name: 'Snow Cube Death By Chocolate Sundae',
    category: 'sundaes',
    price: 169,
    originalPrice: 199,
    rating: 5.0,
    reviews: 310,
    isVeg: true,
    tag: 'Iconic',
    description: 'Warm fudgy chocolate brownie topped with 3 scoops of chocolate softy, hot fudge, dark chocochips, whipped cream and maraschino cherry.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
    options: {
      toppings: [
        { name: 'Extra Brownie Slice', price: 45 },
        { name: 'Choco Lava Shot', price: 30 }
      ]
    }
  },
  {
    id: 'sc-07',
    name: 'Mango Mania Falooda',
    category: 'sundaes',
    price: 139,
    originalPrice: 160,
    rating: 4.8,
    reviews: 87,
    isVeg: true,
    tag: 'Seasonal',
    description: 'Alphonso mango chunks, mango softy, chilled milk, vermicelli, chia seeds, and tutti frutti sprinkle.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80',
    options: {
      toppings: [
        { name: 'Fresh Mango Cubes', price: 25 },
        { name: 'Condensed Milk Drizzle', price: 15 }
      ]
    }
  },

  // Gourmet Burgers
  {
    id: 'sc-08',
    name: 'Snow Cube Double Cheese Supreme Burger',
    category: 'burgers',
    price: 159,
    originalPrice: 189,
    rating: 4.9,
    reviews: 185,
    isVeg: true,
    tag: 'Bestseller',
    description: 'Crispy herb-crusted potato patty, molten cheddar cheese slice, caramelized onions, iceberg lettuce, secret Snow Sauce in brioche bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    options: {
      spiciness: ['Mild', 'Spicy', 'Extra Spicy'],
      toppings: [
        { name: 'Extra Cheddar Cheese Slice', price: 25 },
        { name: 'Jalapeño & Olives', price: 20 },
        { name: 'Crispy Onion Rings Inside', price: 30 }
      ]
    }
  },
  {
    id: 'sc-09',
    name: 'Smokey Paneer Tikka Burger',
    category: 'burgers',
    price: 169,
    originalPrice: 199,
    rating: 4.8,
    reviews: 140,
    isVeg: true,
    tag: 'Chef Special',
    description: 'Char-grilled tandoori paneer slab, mint mayo, crunchy capsicum rings, and tangy tamarind glaze.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80',
    options: {
      spiciness: ['Mild', 'Medium Spicy', 'Tandoori Hot'],
      toppings: [
        { name: 'Extra Paneer Layer', price: 40 },
        { name: 'Cheese Dip', price: 25 }
      ]
    }
  },
  {
    id: 'sc-10',
    name: 'Fiery Crispy Chicken Burger',
    category: 'burgers',
    price: 189,
    originalPrice: 220,
    rating: 4.9,
    reviews: 245,
    isVeg: false,
    tag: 'Hot Seller',
    description: 'Juicy buttermilk fried chicken breast fillet dipped in hot paprika oil, spicy garlic dip, and dill pickles.',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=600&q=80',
    options: {
      spiciness: ['Medium', 'Fiery Paprika', 'Ghost Pepper Extreme'],
      toppings: [
        { name: 'Fried Egg', price: 20 },
        { name: 'Smokey Bacon Slice (Poultry)', price: 35 }
      ]
    }
  },

  // Artisanal Pizzas
  {
    id: 'sc-11',
    name: 'Snow Cube Overload Cheese Pizza (8")',
    category: 'pizzas',
    price: 229,
    originalPrice: 269,
    rating: 4.9,
    reviews: 190,
    isVeg: true,
    tag: 'Bestseller',
    description: 'Hand-tossed sourdough pizza loaded with 4 cheeses (Mozzarella, Cheddar, Processed, Gouda) and Italian herb dust.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    options: {
      crust: ['Classic Hand Tossed', 'Cheese Burst (+₹60)', 'Thin & Crispy'],
      toppings: [
        { name: 'Extra Cheese Burst', price: 60 },
        { name: 'Sweet Corn & Jalapeños', price: 35 },
        { name: 'Paneer Cubes', price: 40 }
      ]
    }
  },
  {
    id: 'sc-12',
    name: 'Farmhouse Special Pizza (8")',
    category: 'pizzas',
    price: 249,
    originalPrice: 289,
    rating: 4.8,
    reviews: 130,
    isVeg: true,
    tag: 'Fresh',
    description: 'Topped with fresh bell peppers, golden sweet corn, button mushrooms, red onions, black olives, and 100% mozzarella.',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=600&q=80',
    options: {
      crust: ['Classic Hand Tossed', 'Cheese Burst (+₹60)'],
      toppings: [
        { name: 'Extra Mushroom', price: 30 },
        { name: 'Periperi Drizzle', price: 20 }
      ]
    }
  },

  // Fries & Quick Bites
  {
    id: 'sc-13',
    name: 'Cheesy Loaded Peri Peri Fries',
    category: 'fries',
    price: 119,
    originalPrice: 139,
    rating: 4.9,
    reviews: 280,
    isVeg: true,
    tag: 'Must Have',
    description: 'Golden skin-on potato fries tossed in African Peri Peri spice mix, smothered with warm liquid cheddar and jalapeño bits.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    options: {
      spiciness: ['Medium Peri Peri', 'Extra Spicy Peri Peri'],
      toppings: [
        { name: 'Extra Cheese Sauce', price: 30 },
        { name: 'Crushed Nachos', price: 20 }
      ]
    }
  },
  {
    id: 'sc-14',
    name: 'Crispy Veg Momos (6 Pcs)',
    category: 'fries',
    price: 109,
    originalPrice: 129,
    rating: 4.7,
    reviews: 165,
    isVeg: true,
    tag: 'Trending',
    description: 'Crunchy deep-fried dumplings stuffed with minced veggies, served with spicy Schezwan dip & creamy mayo.',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=600&q=80',
    options: {
      toppings: [
        { name: 'Schezwan Cheese Sauce Toss (+₹30)', price: 30 },
        { name: 'Extra Spicy Dip', price: 15 }
      ]
    }
  },

  // Thick Shakes
  {
    id: 'sc-15',
    name: 'Nutella Ferrero Thick Shake',
    category: 'shakes',
    price: 159,
    originalPrice: 189,
    rating: 4.9,
    reviews: 215,
    isVeg: true,
    tag: 'Bestseller',
    description: 'Ultra-thick milk shake blended with pure Nutella spread, Ferrero Rocher chocolate, topped with crushed hazelnut and softy cream.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
    options: {
      toppings: [
        { name: 'Whole Ferrero Rocher on Top', price: 45 },
        { name: 'Extra Whipped Cream', price: 25 }
      ]
    }
  },
  {
    id: 'sc-16',
    name: 'Oreo Choco Crunch Shake',
    category: 'shakes',
    price: 129,
    originalPrice: 149,
    rating: 4.8,
    reviews: 175,
    isVeg: true,
    tag: 'Kids Favorite',
    description: 'Blend of double dark Oreos, chilled milk, chocolate softy scoop, rimmed with chocolate fudge and Oreo crumbs.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80',
    options: {
      toppings: [
        { name: 'Extra Crushed Oreo', price: 20 },
        { name: 'Choco Fudge Drizzle', price: 15 }
      ]
    }
  }
];

export const GOOGLE_REVIEWS = [
  {
    id: 1,
    author: 'Karthik Raja',
    rating: 5,
    time: '2 days ago',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    comment: 'Snow Cube in Madipakkam is our go-to late night softy spot! The Triple Chocolate Dip softy cone is absolutely divine. Super budget friendly and clean atmosphere.',
    branch: 'Madipakkam'
  },
  {
    id: 2,
    author: 'Priya Sundaram',
    rating: 5,
    time: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    comment: 'Tried their Royal Kesar Pista Falooda and Cheese Burst Pizza. Unbelievable taste for the price! Staff is very courteous and fast with delivery orders.',
    branch: 'Velachery'
  },
  {
    id: 3,
    author: 'Vignesh Kumar',
    rating: 4,
    time: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    comment: 'Great place for quick bites near SRM Ramapuram. The Peri Peri loaded fries with Nutella Shake is a killer combo. Must visit with friends.',
    branch: 'Ramapuram'
  },
  {
    id: 4,
    author: 'Divya Bharathi',
    rating: 5,
    time: '3 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
    comment: 'The soft-serve quality is on par with premium brands! Kids loved the Death By Chocolate sundae. Quick delivery via their online store.',
    branch: 'Alwarthirunagar'
  }
];

export const PROMO_CODES = {
  'SNOW20': { discountPercent: 20, minAmount: 200, maxDiscount: 100, label: '20% OFF on orders above ₹200' },
  'ICE50': { discountFlat: 50, minAmount: 250, label: 'Flat ₹50 OFF on orders above ₹250' },
  'WELCOME100': { discountPercent: 25, minAmount: 400, maxDiscount: 150, label: '25% OFF on orders above ₹400' }
};
