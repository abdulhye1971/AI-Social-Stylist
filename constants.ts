
import type { StyleDefinition, AspectRatio, DownloadFormat } from './types';

const FACE_MATCH_PROMPT_SUFFIX = "Crucially, preserve the exact facial structure, skin tone, features, and expression of the person in the original photo. The result must be highly realistic and perfectly face-matched.";

export const STYLES: StyleDefinition[] = [
  {
    name: "Luxury Style",
    prompt: `A portrait of the person in a luxury style. They are wearing a rich, designer outfit and sunglasses, with an elegant, opulent background like a high-end hotel lobby or a yacht. The lighting is soft and flattering. ${FACE_MATCH_PROMPT_SUFFIX}`
  },
  {
    name: "Streetwear Fashion",
    prompt: `A portrait of the person in a trendy streetwear fashion style. They are wearing a stylish hoodie, sneakers, and accessories, posing in a cool, urban environment with graffiti or neon lights. ${FACE_MATCH_PROMPT_SUFFIX}`
  },
  {
    name: "Minimal Modern",
    prompt: `A portrait of the person with a minimal modern aesthetic. They are in a simple, well-tailored outfit against a neutral, clean background (e.g., a concrete wall or a minimalist interior). The lighting is natural and creates soft shadows. ${FACE_MATCH_PROMPT_SUFFIX}`
  },
  {
    name: "Retro Cinematic",
    prompt: `A portrait of the person with a retro cinematic tone. The image has a film grain, warm color grading reminiscent of a 70s or 80s movie still. They are in a vintage-inspired outfit. ${FACE_MATCH_PROMPT_SUFFIX}`
  },
  {
    name: "Bold Influencer",
    prompt: `A portrait of the person with a bold, social media influencer style. The lighting is vibrant and trendy (e.g., colored gels or ring light reflections). Their pose is confident and engaging, and the setting is eye-catching. ${FACE_MATCH_PROMPT_SUFFIX}`
  },
];

export const ASPECT_RATIOS: AspectRatio[] = [
    { name: 'Instagram Post', ratio: '1:1', tailwindClass: 'aspect-square', width: 1080, height: 1080 },
    { name: 'Story', ratio: '9:16', tailwindClass: 'aspect-[9/16]', width: 1080, height: 1920 },
    { name: 'YouTube', ratio: '16:9', tailwindClass: 'aspect-[16/9]', width: 1280, height: 720 },
    { name: 'LinkedIn', ratio: '1.91:1', tailwindClass: 'aspect-[1.91/1]', width: 1200, height: 628 },
];

export const DOWNLOAD_FORMATS: DownloadFormat[] = [
    { name: 'JPG', mimeType: 'image/jpeg' },
    { name: 'PNG', mimeType: 'image/png' },
    { name: 'WEBP', mimeType: 'image/webp' },
];
