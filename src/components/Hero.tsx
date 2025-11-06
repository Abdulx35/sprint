export default function Hero() {
  return (
    <main className="bg-white">
      <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Build Something Amazing Today
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Transform your ideas into reality with our powerful platform. Simple, fast, and designed for modern teams.
          </p>
          <div className="space-x-4">
            <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800">
              Get Started →
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Learn More
            </button>
          </div>
        </div>
        {/* Image */}
        <div className="rounded-lg overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2968&auto=format&fit=crop" 
            alt="Modern office" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </main>
  );
}
