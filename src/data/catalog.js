// Accurately matched product catalog using existing workspace assets

import cat1 from '../assets/HomePageAssets/cat-1.png'   // Cabbage
import cat2 from '../assets/HomePageAssets/cat-2.png'   // Strawberries
import cat3 from '../assets/HomePageAssets/cat-3.png'   // Grains & Pulses
import cat4 from '../assets/HomePageAssets/cat-4.png'   // Black Plum
import cat5 from '../assets/HomePageAssets/cat-5.png'   // Custard Apple
import cat9 from '../assets/HomePageAssets/cat-9.png'   // Red Apples
import cat11 from '../assets/HomePageAssets/cat-11.png' // Persimmon Peach
import cat12 from '../assets/HomePageAssets/cat-12.png' // Kiwi
import cat13 from '../assets/HomePageAssets/cat-13.png' // Burger Bun / Deli
import cat14 from '../assets/HomePageAssets/cat-14.png' // Apricot Chocolate Bites

import thumb1 from '../assets/HomePageAssets/thumbnail-1.jpg'   // Carrots
import thumb2 from '../assets/HomePageAssets/thumbnail-2.jpg'   // Bell Peppers
import thumb3 from '../assets/HomePageAssets/thumbnail-3.jpg'   // Mango Juice
import thumb4 from '../assets/HomePageAssets/thumbnail-4.jpg'   // Bananas
import thumb5 from '../assets/HomePageAssets/thumbnail-5.jpg'   // Watermelon
import thumb6 from '../assets/HomePageAssets/thumbnail-6.jpg'   // Durian
import thumb7 from '../assets/HomePageAssets/thumbnail-7.jpg'   // Mango Basket
import thumb8 from '../assets/HomePageAssets/thumbnail-8.jpg'   // Dried Mango
import thumb9 from '../assets/HomePageAssets/thumbnail-9.jpg'   // Sweet Corn
import thumb10 from '../assets/HomePageAssets/thumbnail-10.jpg' // Pomegranate
import thumb11 from '../assets/HomePageAssets/thumbnail-11.jpg' // Avocado
import thumb12 from '../assets/HomePageAssets/thumbnail-12.jpg' // Oranges

import prod1 from '../assets/HomePageAssets/product-1-1.jpg'   // Dandy Blend Herbal Beverage
import prod2 from '../assets/HomePageAssets/product-2-1.jpg'   // Sahale Raspberry Cashew Mix
import prod3 from '../assets/HomePageAssets/product-3-1.jpg'   // Veggie Pops Broccoli Cheddar
import prod4 from '../assets/HomePageAssets/product-4-1.jpg'   // Sahale Sesame Edamame Mix
import prod5 from '../assets/HomePageAssets/product-5-1.jpg'   // Coconut Flakes
import prod6 from '../assets/HomePageAssets/product-6-1.jpg'   // FlapJacked Muffin
import prod7 from '../assets/HomePageAssets/product-7-1.jpg'   // Pistachio Butter
import prod9 from '../assets/HomePageAssets/product-9-1.jpg'   // Café Altura Coffee
import prod10 from '../assets/HomePageAssets/product-10-1.jpg' // Pukka Turmeric Latte
import prod11 from '../assets/HomePageAssets/product-11-1.jpg' // Talenti Gelato
import prod12 from '../assets/HomePageAssets/product-12-1.jpg' // Reishi Coffee
import prod13 from '../assets/HomePageAssets/product-13-1.jpg' // Porganic Tangerine Lemonade
import prod14 from '../assets/HomePageAssets/product-14-1.jpg' // Dried Golden Mango
import prod15 from '../assets/HomePageAssets/product-15-1.jpg' // SweetLeaf Stevia
import prod16 from '../assets/HomePageAssets/product-16-1.jpg' // Organic Moringa Powder

export const todaysFreshDeals = [
  {
    id: 'tfd-1',
    img: cat2,
    unit: '500g',
    category: 'Fruits',
    name: 'Organic Strawberries',
    price: 4.50,
    oldPrice: 5.80,
    badge: 'Save 22%',
    isNew: true,
    brand: 'BerryFarm',
  },
  {
    id: 'tfd-2',
    img: cat1,
    unit: '1 pc',
    category: 'Vegetables',
    name: 'Fresh Green Cabbage',
    price: 2.40,
    oldPrice: 3.00,
    badge: 'Save 20%',
    brand: 'FarmRoots',
  },
  {
    id: 'tfd-3',
    img: thumb2,
    unit: '500g',
    category: 'Vegetables',
    name: 'Trio Bell Peppers',
    price: 3.80,
    oldPrice: 4.60,
    badge: 'Save 18%',
    brand: 'FarmRoots',
  },
  {
    id: 'tfd-4',
    img: thumb12,
    unit: '1kg',
    category: 'Fruits',
    name: 'Valencia Sweet Oranges',
    price: 3.90,
    oldPrice: 4.80,
    badge: 'Save 19%',
    brand: 'SunGrove',
  },
]

export const bestDealsProducts = [
  { id: 'bd-1', img: thumb1, unit: '500g', category: 'Vegetables', name: 'Organic Farm Carrots', price: 2.60, oldPrice: 3.20, badge: 'Save 19%', brand: 'FarmRoots' },
  { id: 'bd-2', img: thumb9, unit: '3 pcs', category: 'Vegetables', name: 'Golden Sweet Corn', price: 3.10, oldPrice: 3.90, badge: 'Save 21%', brand: 'FarmRoots' },
  { id: 'bd-3', img: cat4, unit: '400g', category: 'Fruits', name: 'Fresh Black Plums', price: 4.20, oldPrice: 5.00, badge: 'Save 16%', brand: 'BerryFarm' },
  { id: 'bd-4', img: thumb4, unit: '1kg', category: 'Fruits', name: 'Ripe Organic Bananas', price: 2.30, oldPrice: 2.90, badge: 'Save 20%', brand: 'SunGrove' },
  { id: 'bd-5', img: thumb5, unit: '1kg', category: 'Fruits', name: 'Sweet Watermelon Slices', price: 4.80, oldPrice: 6.00, badge: 'Save 20%', brand: 'BerryFarm' },
  { id: 'bd-6', img: cat12, unit: '500g', category: 'Fruits', name: 'Fresh Organic Kiwi', price: 5.20, oldPrice: 6.40, badge: 'Save 18%', brand: 'SunGrove' },
  { id: 'bd-7', img: prod13, unit: '355ml', category: 'Beverages', name: 'Tangerine Lemonade', price: 3.50, oldPrice: 4.20, badge: 'New', isNew: true, brand: 'Porganic' },
  { id: 'bd-8', img: prod11, unit: '473ml', category: 'Dairy', name: 'Salted Caramel Gelato', price: 6.50, oldPrice: 7.90, badge: 'Save 18%', brand: 'Talenti' },
  { id: 'bd-9', img: prod2, unit: '226g', category: 'Snacks', name: 'Raspberry Cashew Mix', price: 7.40, oldPrice: 8.90, badge: 'Hot', brand: 'Sahale' },
  { id: 'bd-10', img: prod6, unit: '55g', category: 'Bakery', name: 'Chocolate PB Muffin', price: 3.20, oldPrice: 3.80, badge: 'Save 15%', brand: 'FlapJacked' },
  { id: 'bd-11', img: prod9, unit: '340g', category: 'Tea & Coffee', name: 'Organic Ground Coffee', price: 11.90, oldPrice: 13.80, badge: 'Save 14%', brand: 'Café Altura' },
  { id: 'bd-12', img: prod5, unit: '200g', category: 'Pantry', name: 'Organic Coconut Flakes', price: 5.60, oldPrice: 6.80, badge: 'Save 17%', brand: 'GreenLife' },
]

export const dailyEssentials = [
  { id: 'de-1', img: thumb11, unit: '500g', category: 'Fruits', name: 'Creamy Hass Avocados', price: 5.50, oldPrice: 6.80, badge: 'Save 19%', brand: 'SunGrove' },
  { id: 'de-2', img: cat9, unit: '1kg', category: 'Fruits', name: 'Crisp Red Apples', price: 4.10, oldPrice: 5.00, badge: 'Save 18%', brand: 'BerryFarm' },
  { id: 'de-3', img: thumb3, unit: '500ml', category: 'Beverages', name: 'Fresh Mango Juice', price: 3.90, oldPrice: 4.60, badge: 'Save 15%', brand: 'Porganic' },
]

export const limitedProducts = [
  { id: 'lp-1', img: thumb10, unit: '500g', category: 'Fruits', name: 'Ruby Pomegranate', price: 5.40, oldPrice: 6.60, badge: 'Limited', options: ['500g', '1kg', '2kg'], brand: 'BerryFarm' },
  { id: 'lp-2', img: cat11, unit: '600g', category: 'Fruits', name: 'Sweet Persimmon Peach', price: 4.90, oldPrice: 6.00, badge: 'Limited', options: ['600g', '1kg', '1.5kg'], brand: 'SunGrove' },
  { id: 'lp-3', img: thumb6, unit: '1 pc', category: 'Fruits', name: 'Fresh Tropical Durian', price: 12.90, oldPrice: 15.50, badge: 'Rare Pick', options: ['Small', 'Medium', 'Large'], brand: 'GreenLife' },
  { id: 'lp-4', img: prod7, unit: '227g', category: 'Pantry', name: 'Raw Pistachio Butter', price: 13.50, oldPrice: 16.00, badge: 'Small Batch', options: ['227g', '450g'], brand: 'NestFood' },
]

export const freshPantryDeals = [
  { id: 'fp-1', img: prod1, unit: '400g', category: 'Tea & Coffee', name: 'Dandy Herbal Beverage', price: 14.50, oldPrice: 17.50, badge: 'Save 17%', brand: 'GreenLife' },
  { id: 'fp-2', img: prod10, unit: '75g', category: 'Tea & Coffee', name: 'Turmeric Glow Latte', price: 8.90, oldPrice: 10.90, badge: 'Save 18%', isNew: true, brand: 'Pukka' },
  { id: 'fp-3', img: prod3, unit: '85g', category: 'Snacks', name: 'Broccoli Veggie Pops', price: 4.60, oldPrice: 5.50, badge: 'Save 16%', brand: 'NestFood' },
  { id: 'fp-4', img: prod16, unit: '240g', category: 'Pantry', name: 'Organic Moringa Powder', price: 12.20, oldPrice: 14.80, badge: 'Save 18%', brand: 'GreenLife' },
]

export const monthlyDeals = [
  { id: 'md-1', img: thumb7, unit: '2kg Box', category: 'Fruits', name: 'Golden Mango Basket', price: 9.80, oldPrice: 13.50, badge: 'Save 27%', brand: 'SunGrove' },
  { id: 'md-2', img: prod14, unit: '200g', category: 'Snacks', name: 'Dried Golden Mango', price: 6.20, oldPrice: 7.90, badge: 'Save 22%', brand: 'GreenLife' },
  { id: 'md-3', img: prod4, unit: '113g', category: 'Snacks', name: 'Sesame Edamame Mix', price: 5.80, oldPrice: 7.40, badge: 'Save 21%', brand: 'Sahale' },
]

export const extraQuickProducts = [
  { id: 'eq-1', img: cat5, unit: '500g', category: 'Fruits', name: 'Custard Apple', price: 4.70, oldPrice: 5.60, brand: 'SunGrove' },
  { id: 'eq-2', img: cat13, unit: '4 pack', category: 'Bakery', name: 'Artisan Burger Buns', price: 3.40, oldPrice: 4.20, brand: 'FlapJacked' },
  { id: 'eq-3', img: cat14, unit: '180g', category: 'Snacks', name: 'Apricot Choco Bites', price: 4.90, oldPrice: 5.90, brand: 'NestFood' },
  { id: 'eq-4', img: cat3, unit: '1kg', category: 'Pantry', name: 'Mixed Organic Pulses', price: 5.30, oldPrice: 6.40, brand: 'GreenLife' },
  { id: 'eq-5', img: prod12, unit: '30 bags', category: 'Tea & Coffee', name: 'Reishi Instant Coffee', price: 9.50, oldPrice: 11.50, brand: 'Café Altura' },
  { id: 'eq-6', img: prod15, unit: '70 pkts', category: 'Pantry', name: 'SweetLeaf Stevia Box', price: 6.80, oldPrice: 8.20, brand: 'GreenLife' },
  { id: 'eq-7', img: thumb8, unit: '200g', category: 'Snacks', name: 'Tropical Mango Pack', price: 6.10, oldPrice: 7.50, brand: 'BerryFarm' },
]

export const allSearchableProducts = [
  ...todaysFreshDeals,
  ...bestDealsProducts,
  ...dailyEssentials,
  ...limitedProducts,
  ...freshPantryDeals,
  ...monthlyDeals,
  ...extraQuickProducts,
]

export const brands = [
  { name: 'NestFood', tag: 'Organic Pantry', tint: 'bg-pastel-lavender' },
  { name: 'Sahale', tag: 'Craft Snacks', tint: 'bg-pastel-peach' },
  { name: 'Porganic', tag: 'Cold Pressed', tint: 'bg-pastel-blush' },
  { name: 'Talenti', tag: 'Gelato Craft', tint: 'bg-pastel-butter' },
  { name: 'Pukka', tag: 'Herbal Teas', tint: 'bg-pastel-sage' },
  { name: 'BerryFarm', tag: 'Fresh Harvest', tint: 'bg-pastel-sky' },
  { name: 'Café Altura', tag: 'Roastery', tint: 'bg-pastel-lavender' },
  { name: 'FlapJacked', tag: 'Bakery', tint: 'bg-pastel-peach' },
]

export const testimonials = [
  {
    name: 'Aarav Patel',
    role: 'Home Chef, Brooklyn',
    quote:
      'Mr Mart turned our weekly grocery run into a five-minute habit. Every basket of strawberries, avocados, and greens arrives crisp, chilled, and thoughtfully packed in under two hours.',
    rating: 5,
    avatarBg: 'var(--color-pastel-lavender)',
    avatarPrimary: 'var(--color-brand-primary)',
    avatarDeep: 'var(--color-brand-deep)',
  },
  {
    name: 'Maya Lin',
    role: 'Nutritionist, Manhattan',
    quote:
      'I love how easy it is to filter organic snacks, herbal lattes, and seasonal fruit. The freshness quality genuinely rivals our weekend farmers market.',
    rating: 5,
    avatarBg: 'var(--color-pastel-peach)',
    avatarPrimary: 'var(--color-badge-sale)',
    avatarDeep: 'var(--color-brand-deep)',
  },
  {
    name: 'Daniel Brooks',
    role: 'Verified Subscriber',
    quote:
      'Monthly bundles saved our family nearly 30% on pantry staples and coffee. Zero damaged produce and super friendly customer support whenever we update our delivery slot.',
    rating: 5,
    avatarBg: 'var(--color-pastel-sage)',
    avatarPrimary: 'var(--color-success)',
    avatarDeep: 'var(--color-brand-deep)',
  },
]

export const faqs = [
  {
    q: 'How fast do you deliver fresh groceries?',
    a: 'All orders placed before 8:00 PM qualify for express delivery in under 2 hours. You can also schedule a specific chilled delivery window up to 5 days ahead.',
  },
  {
    q: 'Are all fruits and vegetables organically sourced?',
    a: 'Yes! Over 85% of our fresh produce is certified organic and sourced directly from partner local farms. Every item is clearly labeled on its product card.',
  },
  {
    q: 'Can I return or replace an item if it is not fresh?',
    a: 'Absolutely. If anything arrives bruised, damaged, or below your expectations, reach out within 30 days for an instant no-questions-asked refund or replacement.',
  },
  {
    q: 'What payment methods are accepted at checkout?',
    a: 'We accept all major credit and debit cards, Apple Pay, Google Pay, UPI, and cash-on-delivery in eligible neighborhoods.',
  },
  {
    q: 'Do you offer discounts for first-time customers?',
    a: 'New shoppers receive free delivery plus up to 40% off their first three orders automatically—no promo code needed at checkout.',
  },
]
