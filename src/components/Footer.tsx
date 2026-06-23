import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-beige-50 pt-20 pb-10 border-t border-beige-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <a href="#home" className="text-3xl font-serif font-semibold tracking-wider text-gray-900 mb-6 block">
              LUXE<span className="text-gold-500">.</span>
            </a>
            <p className="text-gray-500 font-light text-sm leading-relaxed mb-6">
              A sanctuary of beauty and relaxation. Experience premium treatments tailored to bring out your natural radiance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-medium uppercase tracking-wider mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-500 hover:text-gold-500 transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-gray-500 hover:text-gold-500 transition-colors text-sm">About Us</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-gold-500 transition-colors text-sm">Services</a></li>
              <li><a href="#testimonials" className="text-gray-500 hover:text-gold-500 transition-colors text-sm">Testimonials</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 font-medium uppercase tracking-wider mb-6">Services</h4>
            <ul className="space-y-4">
              <li className="text-gray-500 text-sm">Hair Styling & Color</li>
              <li className="text-gray-500 text-sm">Advanced Skincare</li>
              <li className="text-gray-500 text-sm">Massage Therapy</li>
              <li className="text-gray-500 text-sm">Bridal Packages</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gray-900 font-medium uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-500 text-sm">
                <MapPin size={18} className="mr-3 text-gold-500 shrink-0 mt-0.5" />
                <span>123 Luxury Avenue, Suite 400<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center text-gray-500 text-sm">
                <Phone size={18} className="mr-3 text-gold-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center text-gray-500 text-sm">
                <Mail size={18} className="mr-3 text-gold-500 shrink-0" />
                <span>hello@luxebeauty.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-beige-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Luxe Beauty & Spa. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-gray-900 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gray-900 text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
