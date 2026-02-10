import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-20 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <img src="/logo.png" alt="Nest Nepal" className="h-10 opacity-90" />
          <p className="text-sm leading-relaxed">
            Nest Nepal is the leading Cloud and Hosting provider in Nepal, 
            helping businesses go digital with Google Workspace.
          </p>
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-3"><MapPin size={16} /> Kupondole,Lalitpur Nepal</p>
            <p className="flex items-center gap-3"><Phone size={16} /> +9779864333517</p>
            <p className="flex items-center gap-3"><Mail size={16} /> sales@nestnepal.com</p>
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Products</h4>
          <ul className="space-y-4 text-sm">
            <li className="hover:text-blue-400 cursor-pointer">Google Workspace</li>
            <li className="hover:text-blue-400 cursor-pointer">Cloud Hosting</li>
            <li className="hover:text-blue-400 cursor-pointer">Domain Registration</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-sm">
            <li className="hover:text-blue-400 cursor-pointer">Help Center</li>
            <li className="hover:text-blue-400 cursor-pointer">Blog & Updates</li>
            <li className="hover:text-blue-400 cursor-pointer">Transfer Guide</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Follow Us</h4>
          <div className="flex gap-4">
            <div className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition cursor-pointer"><Facebook size={20} /></div>
            <div className="bg-gray-800 p-2 rounded-full hover:bg-blue-400 transition cursor-pointer"><Twitter size={20} /></div>
            <div className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition cursor-pointer"><Instagram size={20} /></div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        © 2026 Nest Nepal. All Rights Reserved. Google Workspace is a trademark of Google LLC.
      </div>
    </footer>
  );
}