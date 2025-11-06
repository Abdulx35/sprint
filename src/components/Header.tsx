export default function Header() {
  return (
    <header className="bg-white">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-2xl font-bold text-gray-900">⚡️ YourBrand</span>
        </div>
        <div className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-indigo-600">Features</a>
          <a href="#" className="text-gray-600 hover:text-indigo-600">About</a>
          <a href="#" className="text-gray-600 hover:text-indigo-600">Contact</a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="hidden md:block text-gray-600 hover:text-indigo-600">Sign In</button>
          <button className="bg-gray-900 text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
}
