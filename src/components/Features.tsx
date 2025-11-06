export default function Features() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need</h2>
        <p className="text-lg text-gray-600 mb-12">Powerful features to help you work smarter and achieve more.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl text-indigo-500 mb-4">⚡️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h3>
            <p className="text-gray-600">Optimized performance that keeps up with your workflow.</p>
          </div>
          {/* Feature 2 */}
          <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl text-green-500 mb-4">🛡️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure & Reliable</h3>
            <p className="text-gray-600">Enterprise-grade security to protect your data.</p>
          </div>
          {/* Feature 3 */}
          <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl text-purple-500 mb-4">👥</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Team Collaboration</h3>
            <p className="text-gray-600">Work together seamlessly with your team.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
