import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">GH</span>
              </div>
              <span className="font-bold text-xl text-white">GameHub</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Your trusted marketplace for digital games, gift cards, and software licenses.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-500">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-500">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-500">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-blue-500">About Us</Link></li>
              <li><Link href="/how-it-works" className="hover:text-blue-500">How It Works</Link></li>
              <li><Link href="/seller-faq" className="hover:text-blue-500">Become a Seller</Link></li>
              <li><Link href="/affiliate" className="hover:text-blue-500">Affiliate Program</Link></li>
              <li><Link href="/blog" className="hover:text-blue-500">Blog</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/help" className="hover:text-blue-500">Help Center</Link></li>
              <li><Link href="/contact" className="hover:text-blue-500">Contact Us</Link></li>
              <li><Link href="/buyer-protection" className="hover:text-blue-500">Buyer Protection</Link></li>
              <li><Link href="/refund-policy" className="hover:text-blue-500">Refund Policy</Link></li>
              <li><Link href="/disputes" className="hover:text-blue-500">Report Issue</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4">Stay Updated</h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to get special offers and updates.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-blue-500 text-sm"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm text-gray-400">Accepted Payment Methods:</p>
              <div className="flex space-x-3 mt-2">
                <div className="bg-white px-3 py-1 rounded text-xs font-semibold">VISA</div>
                <div className="bg-white px-3 py-1 rounded text-xs font-semibold">Mastercard</div>
                <div className="bg-white px-3 py-1 rounded text-xs font-semibold">PayPal</div>
                <div className="bg-white px-3 py-1 rounded text-xs font-semibold">Stripe</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <img src="/badge-ssl.svg" alt="SSL Secure" className="h-8 opacity-80" />
              <img src="/badge-pci.svg" alt="PCI Compliant" className="h-8 opacity-80" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-gray-400">
              © 2024 GameHub. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-2 md:mt-0">
              <Link href="/terms" className="hover:text-blue-500">Terms of Service</Link>
              <Link href="/privacy" className="hover:text-blue-500">Privacy Policy</Link>
              <Link href="/cookies" className="hover:text-blue-500">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
