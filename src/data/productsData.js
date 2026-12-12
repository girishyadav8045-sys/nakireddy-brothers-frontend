export const productsData = [
  {
    id: 'kaju',
    slug: 'kaju-halwa',
    name: 'Kaju Halwa',
    category: 'Premium Selection',
    badge: 'Best Seller',
    description: 'Experience the royal taste of authentic Madugula Kaju Halwa. Handcrafted with the finest cashews, pure desi ghee, and a perfect blend of traditional spices. Every bite melts in your mouth, offering a rich and unforgettable sweet experience.',
    images: [
      '/src/assets/images/hero1.png',
      '/src/assets/images/hero2.png', // Fallbacks since we only have 3 images
      '/src/assets/images/hero3.png'
    ],
    ingredients: 'Pure Desi Ghee, Premium Roasted Cashews, Saffron, Green Cardamom, Sugar, Wheat Flour Extract (Godhuma Paalu).',
    shelfLife: 'Best before 30 days from the date of manufacturing. Store in a cool, dry place.',
    preparation: 'Traditionally prepared over low wood-fire heat for 48 hours to achieve the perfect texture and aroma.',
    deliveryInfo: 'Freshly packed and dispatched within 24 hours. Delivery takes 3-5 working days across India.',
    rating: 4.9,
    reviewCount: 128,
    variants: [
      { id: 'kaju-250', weight: '250g', price: 299 },
      { id: 'kaju-500', weight: '500g', price: 549 },
      { id: 'kaju-1kg', weight: '1kg', price: 999 }
    ],
    reviews: [
      { id: 1, user: 'Priya R.', rating: 5, comment: 'Absolutely delicious! The cashew flavor is so rich and authentic.' },
      { id: 2, user: 'Suresh K.', rating: 5, comment: 'Reminds me of my childhood in Andhra. Perfect texture.' },
      { id: 3, user: 'Anita M.', rating: 4, comment: 'Very good quality, though a bit sweet for my taste. Packaging was excellent.' }
    ]
  },
  {
    id: 'badam',
    slug: 'badam-halwa',
    name: 'Badam Halwa',
    category: 'Luxury Edition',
    badge: 'Premium',
    description: 'Indulge in our luxurious Badam Halwa, made from finely crushed premium almonds and pure ghee. This dense, nutrient-rich sweet is perfect for festive gifting or a special treat for yourself.',
    images: [
      '/src/assets/images/hero2.png',
      '/src/assets/images/hero1.png',
      '/src/assets/images/hero3.png'
    ],
    ingredients: 'Pure Desi Ghee, Californian Almonds, Milk, Saffron strings, Cardamom, Sugar.',
    shelfLife: 'Best before 25 days from the date of manufacturing. Refrigeration recommended after opening.',
    preparation: 'Almonds are soaked overnight, peeled, and slow-cooked with ghee and milk to create a rich paste.',
    deliveryInfo: 'Freshly packed in secure containers. Dispatched within 24 hours. 3-5 days delivery.',
    rating: 4.8,
    reviewCount: 95,
    variants: [
      { id: 'badam-250', weight: '250g', price: 349 },
      { id: 'badam-500', weight: '500g', price: 649 },
      { id: 'badam-1kg', weight: '1kg', price: 1199 }
    ],
    reviews: [
      { id: 1, user: 'Karthik V.', rating: 5, comment: 'The best Badam Halwa I have ever had online.' },
      { id: 2, user: 'Meena P.', rating: 4, comment: 'Very rich and tasty. Ghee quality is top notch.' }
    ]
  },
  {
    id: 'dryfruit',
    slug: 'dry-fruit-halwa',
    name: 'Dry Fruit Halwa',
    category: 'Healthy Indulgence',
    badge: 'New',
    description: 'A powerhouse of flavor and nutrition. Our Dry Fruit Halwa is packed with an assortment of premium nuts, sweetened naturally with honey, and bound together in a rich, chewy texture.',
    images: [
      '/src/assets/images/hero3.png',
      '/src/assets/images/hero1.png',
      '/src/assets/images/hero2.png'
    ],
    ingredients: 'Walnuts, Almonds, Pistachios, Cashews, Pure Honey, Desi Ghee, Nutmeg, Cardamom.',
    shelfLife: 'Best before 40 days from the date of manufacturing. Store in a cool, dry place.',
    preparation: 'Nuts are lightly roasted and folded into a traditional honey and ghee reduction.',
    deliveryInfo: 'Vacuum sealed for maximum freshness. Dispatched within 24 hours.',
    rating: 4.9,
    reviewCount: 112,
    variants: [
      { id: 'dryfruit-250', weight: '250g', price: 399 },
      { id: 'dryfruit-500', weight: '500g', price: 749 },
      { id: 'dryfruit-1kg', weight: '1kg', price: 1399 }
    ],
    reviews: [
      { id: 1, user: 'Ramesh G.', rating: 5, comment: 'Loaded with nuts! Worth every penny.' },
      { id: 2, user: 'Swetha N.', rating: 5, comment: 'Bought this for Diwali gifting, everyone loved it.' }
    ]
  }
];
