import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { CONTACT_PHONES, MOSQUE_EMAIL } from './constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent">Sunnyvale Masjid</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              We, the Ummah of SUNNYVALE HOMES MUSLIM COMMUNITY collectively and severally inspired by the philosophy of Islam, believing in the oneness of Almighty Allah.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/school" className="hover:text-accent transition-colors">Our School</Link></li>
              <li><Link to="/donate" className="hover:text-accent transition-colors">Donate Now</Link></li>
              <li><Link to="/auth" className="hover:text-accent transition-colors">Member Login</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent shrink-0" />
                <span>Sunnyvale Homes Estate, Abuja, Nigeria</span>
              </li>
              {CONTACT_PHONES.map(phone => (
                <li key={phone} className="flex items-center gap-3">
                  <Phone size={18} className="text-accent shrink-0" />
                  <a href={`tel:${phone}`} className="hover:text-accent transition-colors">{phone}</a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent shrink-0" />
                <a href={`mailto:${MOSQUE_EMAIL}`} className="hover:text-accent transition-colors">{MOSQUE_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Sunnyvale Homes Muslim Community Association. All rights reserved.
          </p>
          <p className="text-xs text-white/30 italic">
            Built with faith and dedication.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
