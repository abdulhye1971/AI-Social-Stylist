import React, { useState } from 'react';
import type { GeneratedImageData, AspectRatio as AspectRatioType, DownloadFormat } from '../types';
import { ASPECT_RATIOS, DOWNLOAD_FORMATS } from '../constants';
import { DownloadIcon, CopyIcon } from './IconComponents';

interface GeneratedImageProps {
  image: GeneratedImageData;
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ image }) => {
  const [activeAspectRatio, setActiveAspectRatio] = useState<AspectRatioType>(ASPECT_RATIOS[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyCaption = () => {
    const captionAndHashtags = `${image.caption}\n\n${image.hashtags.map(h => `#${h.replace(/\s+/g, '')}`).join(' ')}`;
    navigator.clipboard.writeText(captionAndHashtags);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
  };

  const handleDownload = (format: DownloadFormat) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = image.src;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = activeAspectRatio.width;
      canvas.height = activeAspectRatio.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const canvasAspectRatio = canvas.width / canvas.height;
      const imgAspectRatio = img.width / img.height;

      // --- STRATEGY: UNIFIED SMART CROP (Cover) ---
      // This logic mimics `object-fit: cover` with a better heuristic for portraits.
      let sx, sy, sWidth, sHeight;

      if (imgAspectRatio > canvasAspectRatio) {
          // Image is wider than canvas, crop horizontally (center crop)
          sHeight = img.height;
          sWidth = sHeight * canvasAspectRatio;
          sx = (img.width - sWidth) / 2;
          sy = 0;
      } else {
          // Image is taller than canvas, crop vertically
          sWidth = img.width;
          sHeight = sWidth / canvasAspectRatio;
          sx = 0;
          // Bias the crop slightly above center (40% from the top). This is a robust
          // heuristic for portraits to keep the head and shoulders in frame without
          // being too aggressive and cutting off chins.
          sy = (img.height - sHeight) * 0.4;
      }
      
      ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, canvas.width, canvas.height);

      const link = document.createElement('a');
      link.download = `${image.styleName.toLowerCase().replace(/\s+/g, '-')}-${activeAspectRatio.ratio}.${format.name.toLowerCase()}`;
      link.href = canvas.toDataURL(format.mimeType, 0.95);
      link.click();
    };
    setIsDropdownOpen(false);
  };

  return (
    <div className="bg-gray-800/50 p-4 rounded-2xl shadow-lg border border-gray-700 flex flex-col justify-between">
      <div>
        <div className={`relative w-full overflow-hidden rounded-lg mb-4 ${activeAspectRatio.tailwindClass} transition-all duration-300 bg-gray-900`}>
          <img 
            src={image.src} 
            alt={image.styleName} 
            className="w-full h-full object-cover"
            // Use object-position to mirror the download logic for an accurate preview.
            // 'center 40%' positions the vertical center of the image at the 40% mark
            // of the container, effectively cropping more from the bottom than the top.
            style={{ objectPosition: 'center 40%' }}
          />
        </div>
        <h3 className="font-bold text-lg text-center text-gray-200">{image.styleName}</h3>
        
        <div className="my-4 text-center px-2">
            <div className="relative mb-3">
                <p className="text-gray-300 text-sm italic">"{image.caption}"</p>
                 <button 
                    onClick={handleCopyCaption} 
                    title="Copy Caption & Hashtags"
                    className="absolute -top-2 -right-2 bg-gray-700 p-1.5 rounded-full hover:bg-purple-600 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                    <CopyIcon className="h-4 w-4 text-gray-300" />
                </button>
                {copied && <span className="absolute -top-8 right-0 bg-green-600 text-white text-xs px-2 py-0.5 rounded-md">Copied!</span>}
            </div>
            <div className="flex flex-wrap justify-center gap-x-2 gap-y-1">
                {image.hashtags.map((tag, index) => (
                    <span key={index} className="text-xs text-purple-400">#{tag.replace(/\s+/g, '')}</span>
                ))}
            </div>
        </div>
      </div>
      
      <div className="mt-auto">
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-400 mb-2 text-center">Preview Aspect Ratio</label>
          <div className="grid grid-cols-4 gap-2">
              {ASPECT_RATIOS.map(ar => (
                  <button
                  key={ar.name}
                  onClick={() => setActiveAspectRatio(ar)}
                  className={`text-xs py-1.5 px-1 rounded-md transition-colors ${
                      activeAspectRatio.name === ar.name ? 'bg-purple-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                  >
                  {ar.ratio}
                  </button>
              ))}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-700 relative">
          <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
              <DownloadIcon className="h-5 w-5 mr-2"/>
              Download
          </button>

          {isDropdownOpen && (
              <div 
                className="absolute bottom-full mb-2 w-full bg-gray-600 rounded-lg shadow-xl py-1 z-10 animate-fade-in"
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                  {DOWNLOAD_FORMATS.map(format => (
                      <button
                          key={format.name}
                          onClick={() => handleDownload(format)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-purple-600 hover:text-white"
                      >
                          Download as {format.name}
                      </button>
                  ))}
              </div>
          )}
        </div>
      </div>
    </div>
  );
};