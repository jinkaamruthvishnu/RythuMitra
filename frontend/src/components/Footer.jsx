import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#134e23] via-[#1b6b2f] to-[#134e23] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-4 gap-8 pb-8 border-b border-white/15">
          <div className="md:col-span-2 space-y-3">
            <Logo dark />
            <p className="text-sm text-emerald-100/90 max-w-md leading-relaxed">
              RythuMitra connects Indian farmers directly with shop owners, supermarkets, hotels, and wholesalers—eliminating middlemen and ensuring fair prices for fresh produce.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-emerald-200 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-emerald-50/90">
              <li><Link to="/" className="hover:text-white hover:underline">Home</Link></li>
              <li><Link to="/marketplace" className="hover:text-white hover:underline">Browse Crops</Link></li>
              <li><a href="/#about" className="hover:text-white hover:underline">About RythuMitra</a></li>
              <li><a href="/#contact" className="hover:text-white hover:underline">Contact Support</a></li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm text-emerald-50/90">
            <h4 className="font-bold text-sm uppercase tracking-wider text-emerald-200 mb-3">
              Contact Details
            </h4>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-300" />
              <span>+91 1800-425-7984 (Toll Free)</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-300" />
              <span>support@rythumitra.in</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-300" />
              <span>AgriTech Hub, Vijayawada & Hyderabad</span>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-emerald-100 font-medium text-center">
            Empowering Farmers • Building a Direct Marketplace • A Prosperous Future
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              aria-label="YouTube"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="mailto:support@rythumitra.in"
              aria-label="Email"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
