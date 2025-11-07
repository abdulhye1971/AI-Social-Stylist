
import React from 'react';
import type { GeneratedImageData } from '../types';
import { GeneratedImage } from './GeneratedImage';

interface GeneratedImageGridProps {
    images: GeneratedImageData[];
}

export const GeneratedImageGrid: React.FC<GeneratedImageGridProps> = ({ images }) => {
    return (
        <div className="animate-fade-in">
             <h2 className="text-xl font-bold mb-4 text-gray-200">2. Your Generated Styles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {images.map((image) => (
                    <GeneratedImage key={image.id} image={image} />
                ))}
            </div>
        </div>
    );
}
