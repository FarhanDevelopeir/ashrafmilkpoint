// Shop details used across the whole website. Edit them here only.
export const shop = {
  name: 'Ashraf Milk Point',
  phoneDisplay: '0334 4988801',
  phoneIntl: '923344988801', // country code, no + or leading 0
  address: 'J276+QCQ, Westridge 3, Rawalpindi, 46000, Pakistan',
  area: 'Westridge 3, Rawalpindi',
  // Example: 'Daily, 7:00 AM to 11:00 PM'. Leave empty until confirmed.
  hours: '',
};

const mapQuery = encodeURIComponent('Ashraf Milk Point, Westridge 3, Rawalpindi');
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapEmbed = `https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`;

export const whatsapp = (text: string) =>
  `https://wa.me/${shop.phoneIntl}?text=${encodeURIComponent(text)}`;

export const generalMessage = `Assalam o Alaikum ${shop.name}! I have a question.`;
