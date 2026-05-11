export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* Hero Section */}
      <section className="px-8 py-24 max-w-6xl mx-auto">
        <h1 className="text-6xl font-bold leading-tight mb-6">
          AI-Powered Retail Intelligence
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mb-10">
          Pulse Retail Intelligence helps brands and retailers make smarter
          decisions using AI-driven pricing analytics, consumer insights,
          and e-commerce trend monitoring.
        </p>

        <div className="flex gap-4">
          <button className="bg-black text-white px-6 py-3 rounded-xl">
            Contact Us
          </button>

          <button className="border border-black px-6 py-3 rounded-xl">
            Learn More
          </button>
        </div>
      </section>

      {/* About */}
      <section className="px-8 py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">About</h2>

          <p className="text-lg text-gray-700 leading-8">
            Pulse Retail Intelligence is a Los Angeles based retail analytics
            company focused on AI-powered consumer insights, pricing intelligence,
            and e-commerce market analysis.

            We help modern brands understand market trends, optimize pricing,
            and track consumer behavior across digital platforms.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Services</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="border p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">
                Pricing Intelligence
              </h3>

              <p className="text-gray-600">
                AI-powered pricing analysis across marketplaces and retailers.
              </p>
            </div>

            <div className="border p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">
                Consumer Insights
              </h3>

              <p className="text-gray-600">
                Data-driven consumer behavior and trend analysis.
              </p>
            </div>

            <div className="border p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">
                Retail Analytics
              </h3>

              <p className="text-gray-600">
                Retail performance monitoring and market intelligence solutions.
              </p>
            </div>

            <div className="border p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">
                E-commerce Trends
              </h3>

              <p className="text-gray-600">
                Track emerging e-commerce opportunities and product trends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-8 py-20 bg-black text-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Contact</h2>

          <p className="text-lg mb-4">
            admin@pulseretailintelligence.com
          </p>

          <p className="text-gray-400">
            Los Angeles, California
          </p>
        </div>
      </section>
    </main>
  );
}