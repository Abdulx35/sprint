export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-lg font-semibold mb-4">⚡️ YourBrand</h4>
            <p className="text-gray-600">Building the future of productivity.</p>
          </div>
          {/* Product */}
          <div>
            <h5 className="font-semibold text-gray-800 mb-4">Product</h5>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">Features</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">Pricing</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">Security</a></li>
            </ul>
          </div>
          {/* Company */}
          <div>
            <h5 className="font-semibold text-gray-800 mb-4">Company</h5>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">About</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">Blog</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">Careers</a></li>
            </ul>
          </div>
          {/* Legal */}
          <div>
            <h5 className="font-semibold text-gray-800 mb-4">Legal</h5>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">Privacy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">Terms</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-6 text-center text-gray-600">
          <p>© 2025 YourBrand. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
