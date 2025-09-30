'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DesignPage() {
  const router = useRouter();
  const [selectedStyle, setSelectedStyle] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const artStyles = [
    { id: '1', name: 'Watercolor', description: 'Soft and dreamy watercolor art' },
    { id: '2', name: 'Modern', description: 'Clean and contemporary design' },
    { id: '3', name: 'Vintage', description: 'Classic retro aesthetic' },
    { id: '4', name: 'Minimalist', description: 'Simple and elegant' },
  ];

  const handleGenerate = async () => {
    if (!selectedStyle) return;

    setIsGenerating(true);
    try {
      const details = sessionStorage.getItem('cardDetails');
      const response = await fetch('/api/generate-card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          details: details ? JSON.parse(details) : {},
          styleId: selectedStyle,
        }),
      });

      const data = await response.json();
      setGeneratedImage(data.imageUrl);
      sessionStorage.setItem('cardImage', data.imageUrl);
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNext = () => {
    if (generatedImage) {
      router.push('/create/preview');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <Link href="/create/details" className="text-purple-600 hover:text-purple-700">
            ← Back
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-2">Design Your Card</h1>
          <p className="text-gray-600 mb-8">Step 2 of 3: Choose Art Style</p>

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">Select Art Style</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {artStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      selectedStyle === style.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-300 hover:border-purple-300'
                    }`}
                  >
                    <h3 className="font-semibold text-lg">{style.name}</h3>
                    <p className="text-gray-600 text-sm">{style.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!selectedStyle || isGenerating}
              className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {isGenerating ? 'Generating...' : 'Generate Card Design'}
            </button>

            {generatedImage && (
              <div className="space-y-4">
                <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                  <img src={generatedImage} alt="Generated card" className="w-full" />
                </div>
                <button
                  onClick={handleNext}
                  className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  Next: Preview & Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
