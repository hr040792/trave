import Link from "next/link";
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">Servi Travels</h3>
            <p className="text-gray-400 mb-4">
              Your trusted travel partner in Patna. Premium taxi services with professional drivers and well-maintained vehicles.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <FiFacebook className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <FiInstagram className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <FiTwitter className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/fleet" className="text-gray-400 hover:text-primary transition-colors">
                  Fleet
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services#airport" className="text-gray-400 hover:text-primary transition-colors">
                  Airport Transfer
                </Link>
              </li>
              <li>
                <Link href="/services#outstation" className="text-gray-400 hover:text-primary transition-colors">
                  Outstation Travel
                </Link>
              </li>
              <li>
                <Link href="/services#wedding" className="text-gray-400 hover:text-primary transition-colors">
                  Wedding Cars
                </Link>
              </li>
              <li>
                <Link href="/services#corporate" className="text-gray-400 hover:text-primary transition-colors">
                  Corporate Travel
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FiPhone className="text-primary mt-1" />
                <a href="tel:+917667514769" className="text-gray-400 hover:text-primary transition-colors">
                  +91 76675 14769
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <FiMail className="text-primary mt-1" />
                <a href="mailto:hr040792@gmail.com" className="text-gray-400 hover:text-primary transition-colors">
                  hr040792@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <FiMapPin className="text-primary mt-1" />
                <span className="text-gray-400">East Ram Krishna Nagar, N.T.P.C Colony, Gali No 4, Patna</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} Servi Travels Patna. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
