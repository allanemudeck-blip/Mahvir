import React from 'react';
import { MapPin, Phone, Mail, Building2, Store } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <div className="bg-slate-50 border-t border-slate-200">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
        
        {/* Locations */}
        <div className="p-8 space-y-6">
          <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4 flex items-center gap-2">
            <MapPin size={16} /> Locations
          </h3>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="mt-1 min-w-[20px] text-slate-400">
                <Building2 size={20} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Head Office</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  PLOT 08, Shop 07, Bhatia Building<br/>
                  Wilson Road
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="mt-1 min-w-[20px] text-slate-400">
                <Store size={20} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Main Store</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Kawempe, Opposite Stabex Petrol Station<br/>
                  P.O. Box 25700, Kampala, Uganda
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="p-8 space-y-6 flex flex-col justify-center">
           <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Phone size={16} /> Get in Touch
          </h3>
          
          <div className="space-y-6">
            <a href="tel:+256755315932" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Call Us Now</p>
                <p className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  +256 755 315 932
                </p>
              </div>
            </a>

            <a href="mailto:RAGHUZ22@YAHOO.COM" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-white transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Email Us</p>
                <p className="text-lg font-bold text-slate-900 group-hover:text-cyan-600 transition-colors lowercase">
                  RAGHUZ22@YAHOO.COM
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Brand Promise/Footer */}
        <div className="p-8 bg-blue-900 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
          
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Partner with us</h3>
            <p className="text-blue-200 text-sm mb-6 leading-relaxed">
              Supplying high-quality pharmaceutical and medical supplies across Uganda. Reliable service, hygienic standards, and competitive pricing.
            </p>
          </div>

          <div className="relative z-10 pt-6 border-t border-blue-800">
             <p className="text-xs text-blue-400 text-center">
              © {new Date().getFullYear()} Planet Pharmaceuticals (U) LTD
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};