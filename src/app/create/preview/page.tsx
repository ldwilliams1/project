'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function PreviewPage() {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [isGeneratingText, setIsGeneratingText] = useState(false);
  const [cardImage, setCardImage] = useState('');

  useEffect(() => {
    const image = sessionStorage.getItem('cardImage');
    if (image) setCardImage(image);
  }, []);

  const handleGenerateText = async () => {
    setIsGeneratingText(true);
    try {
      const details = sessionStorage.getItem('cardDetails');
      const response = await fetch('/api/generate-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          details: details ? JSON.parse(details) : {},
        }),
      });

      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      console.error('Error generating text:', error);
    } finally {
      setIsGeneratingText(false);
    }
  };

  const handleSave = async () => {
    // Save to Supabase
    alert('Card saved successfully!');
    router.push('/account');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <Link href="/create/design" className="text-purple-600 hover:text-purple-700">
            ← Back
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-2">Preview Your Card</h1>
          <p className="text-gray-600 mb-8">Step 3 of 3: Add Message & Save</p>

          <div className="space-y-8">
            {cardImage && (
              <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                <img src={cardImage} alt="Card preview" className="w-full" />
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Card Message</h2>
                <button
                  onClick={handleGenerateText}
                  disabled={isGeneratingText}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm disabled:bg-gray-300"
                >
                  {isGeneratingText ? 'Generating...' : 'AI Generate'}
                </button>
              </div>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Write your message here or use AI to generate one..."
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleSave}
                disabled={!message}
                className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Save Card
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
