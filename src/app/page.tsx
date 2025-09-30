import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            CARDAGN
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            AI-Powered Personalized Greeting Cards
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/create/details"
              className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold"
            >
              Create Card
            </Link>
            <Link
              href="/account"
              className="px-8 py-3 bg-white text-purple-600 border-2 border-purple-600 rounded-lg hover:bg-purple-50 transition-colors font-semibold"
            >
              My Account
            </Link>
          </div>
        </header>

        <section className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">🎨 AI-Generated Art</h3>
            <p className="text-gray-600">
              Unique designs created just for your recipient using advanced AI
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">✍️ Personal Messages</h3>
            <p className="text-gray-600">
              AI helps craft the perfect message or write your own
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">📬 Print & Ship</h3>
            <p className="text-gray-600">
              Professional printing and delivery right to your door
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
