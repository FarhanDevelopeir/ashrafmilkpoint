// Add, remove or edit products here. The Shop page and WhatsApp messages update themselves.
//   price: a number in rupees, or null to show "Ask price on WhatsApp"
//   size:  for example '1 Litre' (optional)
//   photo: a file name inside src/assets/products/, for example 'cow-milk.jpg'
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number | null;
  size?: string;
  photo: string;
  featured?: boolean;
}

export const categories: { name: string; photo: string }[] = [
  { name: 'Milk', photo: 'cow-milk.jpg' },
  { name: 'Yogurt', photo: 'dahi.jpg' },
  { name: 'Desserts', photo: 'gajar-halwa.jpg' },
  { name: 'Dairy', photo: 'butter.jpg' },
];

export const products: Product[] = [
  { id: 'cow-milk', name: 'Cow Milk', category: 'Milk', photo: 'cow-milk.jpg', price: null, featured: true, description: 'Light and smooth, for drinking, cereal and everyday chai.' },
  { id: 'buffalo-milk', name: 'Buffalo Milk', category: 'Milk', photo: 'buffalo-milk.jpg', price: null, description: 'Rich and creamy, a favourite for doodh patti and desserts.' },
  { id: 'dahi', name: 'Dahi', category: 'Yogurt', photo: 'dahi.jpg', price: null, featured: true, description: 'Thick yogurt for raita, cooking or a simple bowl on the side.' },
  { id: 'lassi', name: 'Lassi', category: 'Yogurt', photo: 'lassi.jpg', price: null, description: 'A cool yogurt drink. Tell us if you like it sweet or salted.' },
  { id: 'kheer', name: 'Kheer Cup', category: 'Desserts', photo: 'kheer.jpg', price: null, featured: true, description: 'Creamy kheer in a single cup, finished with chopped nuts.' },
  { id: 'gajar-halwa', name: 'Gajar Halwa', category: 'Desserts', photo: 'gajar-halwa.jpg', price: null, description: 'The classic carrot halwa. Message us to check the season.' },
  { id: 'desi-ghee', name: 'Desi Ghee', category: 'Dairy', photo: 'desi-ghee.jpg', price: null, featured: true, description: 'Golden and fragrant, for parathas, daal and home cooking.' },
  { id: 'butter', name: 'Butter', category: 'Dairy', photo: 'butter.jpg', price: null, description: 'Soft white makhan for hot parathas and fresh roti.' },
  { id: 'cream', name: 'Cream', category: 'Dairy', photo: 'cream.jpg', price: null, description: 'Thick cream for breakfast, desserts and rich gravies.' },
  { id: 'paneer', name: 'Paneer', category: 'Dairy', photo: 'paneer.jpg', price: null, description: 'Firm, mild paneer that holds its shape in the pan.' },
];

export const priceLabel = (p: Product) =>
  p.price === null ? 'Ask price on WhatsApp' : `Rs. ${p.price.toLocaleString('en-PK')}`;

export const productMessage = (p: Product) =>
  [
    'Assalam o Alaikum! I am interested in:',
    `*${p.name}*`,
    p.size ? `Size: ${p.size}` : '',
    p.price === null ? 'Please tell me the price.' : `Price: ${priceLabel(p)}`,
    'Is it available today?',
  ].filter(Boolean).join('\n');
