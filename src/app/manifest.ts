import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'CREMA — The Art of Coffee',
    short_name: 'CREMA',
    description: 'Haute Roastery & Sensory Atelier. 9.2 Bar Artisanal Extraction.',
    start_url: '/',
    display: 'standalone',
    background_color: '#250F0C',
    theme_color: '#250F0C',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
