export const galleryPhotos = [
  { name: 'nature-valley', category: 'Nature', alt: 'A winding road through a green valley in morning mist', credit: 'Christopher Politano', source: 'https://unsplash.com/photos/IGeYqbvc3GY' },
  { name: 'coastal-village', category: 'Coastal', alt: 'A village overlooking a turquoise bay along the English coast', credit: 'Howard Walsh', source: 'https://unsplash.com/photos/kfdnk0X6bG4' },
  { name: 'culture-pottery', category: 'Culture', alt: 'Decorative ceramic vases and bowls at a market stall', credit: 'Eric Prouzet', source: 'https://unsplash.com/photos/3efIpfjymDM' },
  { name: 'personal-reading', category: 'Personal', alt: 'A ceramic cup of coffee beside an open book on a wooden table', credit: 'Yunus Tuğ', source: 'https://www.pexels.com/photo/12834037/' },
  { name: 'nature-wildflowers', category: 'Nature', alt: 'Wildflowers overlooking the sea at the White Cliffs of Dover', credit: 'Inga Gaile', source: 'https://unsplash.com/photos/uxuVZaIpZII' },
] as const;

export type GalleryPhoto = (typeof galleryPhotos)[number];

export const artistProfile = 'https://www.artyparti.com/artists/folasade-fasoyiro';
export const theatreProject = 'https://www.unfoldingtheatre.co.uk/dear-sunderland';
