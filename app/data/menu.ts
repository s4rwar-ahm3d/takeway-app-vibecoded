import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // ── Burgers ──────────────────────────────────────────────
  {
    id: 'b1', name: 'Classic Smash Burger', category: 'Burgers',
    price: 8.50, calories: 620,
    description: 'Double smash patty, house pickles, American cheese & our signature sauce',
    emoji: '🍔', popular: true, tags: ['chef pick'],
  },
  {
    id: 'b2', name: 'Truffle Cheeseburger', category: 'Burgers',
    price: 11.50, calories: 740,
    description: 'Aged cheddar, truffle aioli & caramelised shallots on a brioche bun',
    emoji: '🍔', tags: ['new'],
  },
  {
    id: 'b3', name: 'BBQ Bacon Stack', category: 'Burgers',
    price: 12.00, calories: 880,
    description: 'Smoked streaky bacon, whisky BBQ glaze & crispy fried shallots',
    emoji: '🥓', popular: true,
  },
  {
    id: 'b4', name: 'Spicy Crispy Chicken', category: 'Burgers',
    price: 10.00, calories: 690,
    description: 'Buttermilk fried chicken thigh, ghost pepper mayo & pickled jalapeños',
    emoji: '🌶️', tags: ['spicy', 'new'],
  },
  {
    id: 'b5', name: 'Garden Smash', category: 'Burgers',
    price: 9.00, calories: 490,
    description: 'Plant-based patty, whipped avocado, roasted tomato & crispy onion',
    emoji: '🥑', tags: ['vegan'],
  },

  // ── Pizza ─────────────────────────────────────────────────
  {
    id: 'p1', name: 'Margherita', category: 'Pizza',
    price: 9.00, calories: 780,
    description: 'San Marzano tomato, 24-hour fior di latte & fresh basil',
    emoji: '🍕', popular: true, tags: ['veggie'],
  },
  {
    id: 'p2', name: 'Nduja Pepperoni', category: 'Pizza',
    price: 12.00, calories: 960,
    description: 'Spicy nduja, cupped pepperoni, chilli honey drizzle',
    emoji: '🍕', popular: true, tags: ['spicy'],
  },
  {
    id: 'p3', name: 'Smoky BBQ Chicken', category: 'Pizza',
    price: 12.50, calories: 920,
    description: 'Pulled chicken, smoked mozzarella, red onion & charred corn',
    emoji: '🍕',
  },
  {
    id: 'p4', name: 'Wild Mushroom', category: 'Pizza',
    price: 11.00, calories: 760,
    description: 'Truffle base, wild mushrooms, taleggio & fresh thyme',
    emoji: '🍕', tags: ['veggie', 'chef pick'],
  },
  {
    id: 'p5', name: 'Four Cheese', category: 'Pizza',
    price: 11.50, calories: 1020,
    description: 'Mozzarella, gorgonzola, gruyère & pecorino on a white base',
    emoji: '🧀', tags: ['veggie'],
  },

  // ── Sides ────────────────────────────────────────────────
  {
    id: 's1', name: 'Smash Fries', category: 'Sides',
    price: 4.50, calories: 380,
    description: 'Twice-cooked fries tossed in house seasoning & parmesan',
    emoji: '🍟', popular: true,
  },
  {
    id: 's2', name: 'Truffle Parmesan Fries', category: 'Sides',
    price: 5.50, calories: 420,
    description: 'Shoestring fries, truffle oil, aged parmesan & chive',
    emoji: '🍟', tags: ['chef pick'],
  },
  {
    id: 's3', name: 'Crispy Onion Rings', category: 'Sides',
    price: 4.00, calories: 340,
    description: 'Beer-battered with chipotle ranch dip',
    emoji: '🧅',
  },
  {
    id: 's4', name: 'Garlic Focaccia', category: 'Sides',
    price: 3.50, calories: 290,
    description: 'Warm rosemary focaccia with herb butter & sea salt',
    emoji: '🥖', tags: ['veggie'],
  },
  {
    id: 's5', name: 'House Slaw', category: 'Sides',
    price: 3.00, calories: 180,
    description: 'Crunchy red & white cabbage with apple cider dressing',
    emoji: '🥗', tags: ['vegan', 'gluten-free'],
  },

  // ── Drinks ───────────────────────────────────────────────
  {
    id: 'd1', name: 'Craft Cola', category: 'Drinks',
    price: 2.50, calories: 140,
    description: 'Small-batch vanilla cola, served over crushed ice',
    emoji: '🥤', popular: true,
  },
  {
    id: 'd2', name: 'Pressed Lemonade', category: 'Drinks',
    price: 3.50, calories: 110,
    description: 'Freshly pressed with mint & elderflower syrup',
    emoji: '🍋', tags: ['vegan'],
  },
  {
    id: 'd3', name: 'Signature Shake', category: 'Drinks',
    price: 5.50, calories: 580,
    description: 'Thick blend — salted caramel, chocolate or vanilla malt',
    emoji: '🥛', popular: true,
  },
  {
    id: 'd4', name: 'Iced Matcha', category: 'Drinks',
    price: 4.50, calories: 95,
    description: 'Ceremonial-grade matcha with oat milk & honey',
    emoji: '🍵', tags: ['new', 'vegan'],
  },
  {
    id: 'd5', name: 'Still / Sparkling Water', category: 'Drinks',
    price: 1.50, calories: 0,
    description: 'Premium mineral water, chilled',
    emoji: '💧', tags: ['vegan', 'gluten-free'],
  },

  // ── Desserts ──────────────────────────────────────────────
  {
    id: 'de1', name: 'Warm Brownie', category: 'Desserts',
    price: 5.50, calories: 540,
    description: 'Valrhona chocolate brownie, salted caramel & vanilla bean gelato',
    emoji: '🍫', popular: true, tags: ['chef pick'],
  },
  {
    id: 'de2', name: 'NY Cheesecake', category: 'Desserts',
    price: 5.00, calories: 490,
    description: 'Baked cheesecake with seasonal berry compote',
    emoji: '🍰',
  },
  {
    id: 'de3', name: 'Churros & Dip', category: 'Desserts',
    price: 4.50, calories: 460,
    description: 'Cinnamon-dusted churros with dark chocolate dipping sauce',
    emoji: '🥐', tags: ['new'],
  },
  {
    id: 'de4', name: 'Gelato (2 Scoops)', category: 'Desserts',
    price: 3.50, calories: 280,
    description: 'Daily selection — ask for today\'s flavours',
    emoji: '🍦', tags: ['veggie', 'gluten-free'],
  },
];
