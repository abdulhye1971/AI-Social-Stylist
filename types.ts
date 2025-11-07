export interface StyleDefinition {
  name: string;
  prompt: string;
}

export interface AspectRatio {
  name: string;
  ratio: string;
  tailwindClass: string;
  width: number;
  height: number;
}

export interface DownloadFormat {
  name: 'JPG' | 'PNG' | 'WEBP';
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
}

export interface GeneratedImageData {
  id: string;
  src: string;
  styleName: string;
  caption: string;
  hashtags: string[];
}
