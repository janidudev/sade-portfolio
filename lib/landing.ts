export const galleryPhotos = [
  { name: '1', alt: 'A group in red shirts posing with raised arms outdoors' },
  { name: '2', alt: 'Two people chatting across a café table' },
  { name: '3', alt: 'Two people posing together beside a wall display' },
  { name: '4', alt: 'Four friends smiling for a group selfie' },
  { name: '5', alt: 'A woman in costume posing beneath a Writers Toolkit sign' },
  { name: '6', alt: 'A woman in a yellow dress standing in the surf' },
] as const;

export type GalleryPhoto = (typeof galleryPhotos)[number];

export const poetrySampleNote = 'Illustrative poetry samples for this website preview.';

export const poetryPreviews = [
  { title: 'The Quiet Between', excerpt: 'A reflection on silence, healing and finding strength within ourselves.' },
  { title: 'Roots and Wings', excerpt: 'An exploration of cultural identity, belonging and personal growth.' },
] as const;

export const artistProfile = 'https://www.artyparti.com/artists/folasade-fasoyiro';
export const theatreProject = 'https://www.unfoldingtheatre.co.uk/dear-sunderland';
