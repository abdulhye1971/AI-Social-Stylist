import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { GeneratedImageGrid } from './components/GeneratedImageGrid';
import { Loader } from './components/Loader';
import type { GeneratedImageData } from './types';
import { generateStyledImagesAndCaptions } from './services/geminiService';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImageData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (imageDataUrl: string) => {
    setUploadedImage(imageDataUrl);
    setGeneratedImages([]);
    setError(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const results = await generateStyledImagesAndCaptions(uploadedImage);
      setGeneratedImages(results);
    } catch (err) {
      console.error(err);
      setError("Failed to generate images. The model may be unavailable or the image could not be processed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            AI Social Stylist
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Transform your portrait into stunning, social-media-ready styles.
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700">
              <ImageUploader onImageUpload={handleImageUpload} uploadedImage={uploadedImage} />
              
              {uploadedImage && (
                <div className="mt-6 text-center">
                  <button
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-purple-500/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500"
                  >
                    {isLoading ? 'Generating...' : (generatedImages.length > 0 ? 'Generate Again' : 'Generate Styles')}
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-8">
              {isLoading && <Loader />}
              {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">
                  <p className="font-bold">An Error Occurred</p>
                  <p>{error}</p>
                </div>
              )}
              {!isLoading && generatedImages.length > 0 && (
                <GeneratedImageGrid images={generatedImages} />
              )}
               {!isLoading && !error && generatedImages.length === 0 && (
                <div className="flex items-center justify-center h-full bg-gray-800/50 p-6 rounded-2xl border-2 border-dashed border-gray-700 min-h-[500px]">
                    <div className="text-center text-gray-500">
                        <p className="text-xl font-medium">Your generated images will appear here.</p>
                        <p>Upload a photo and click "Generate Styles" to begin.</p>
                    </div>
                </div>
              )}
            </div>
          </div>
        </main>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Powered by Google Gemini. Images and text are AI-generated.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
