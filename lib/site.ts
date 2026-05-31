export const site = {
  name: 'Butterly Bakes',
  tagline: 'Baked with Butter & Love',
  website: 'www.butterlybakes.com',
  whatsappDisplay: '076 920 6764',
  whatsappNumber: '94769206764',
  country: 'Sri Lanka',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
}

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ''
  }`
