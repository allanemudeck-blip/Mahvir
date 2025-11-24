import React from 'react';
import { Product } from '../types';
import { 
  Pill, 
  FlaskConical, 
  Droplets, 
  Activity, 
  Stethoscope,
  SprayCan,
  Syringe,
  Plus
} from 'lucide-react';

const products: Product[] = [
  { id: '1', name: 'Metro IV', category: 'Supply', icon: Activity, color: 'text-rose-500' },
  { id: '2', name: 'Dicloday Cream Tube', category: 'Topical', icon: Syringe, color: 'text-blue-500' },
  { id: '3', name: 'Dicloday Roll-On', category: 'Topical', icon: Stethoscope, color: 'text-cyan-500' },
  { id: '4', name: 'Ifmol', category: 'Medicine', icon: Pill, color: 'text-emerald-500' },
  { id: '5', name: 'Ecodax-G', category: 'Topical', icon: Droplets, color: 'text-indigo-500' },
  { id: '6', name: 'Surgical Spirit', category: 'Supply', icon: FlaskConical, color: 'text-violet-500' },
  { id: '7', name: 'Povidone Iodine', category: 'Supply', icon: Droplets, color: 'text-amber-600' },
  { id: '8', name: 'Zecufy Syrup', category: 'Syrup', icon: FlaskConical, color: 'text-teal-600' },
];

export const ProductGrid: React.FC = () => {
  return (
    <div className="py-8 px-6 md:px-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-8 w-1 bg-blue-500 rounded-full"></div>
        <h2 className="text-2xl font-bold text-slate-800">Available Products</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <div 
            key={product.id}
            className="group relative bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 hover:-translate-y-1"
          >
            <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors ${product.color}`}>
              <product.icon size={24} />
            </div>
            
            <h3 className="font-bold text-slate-800 text-lg mb-1 group-hover:text-blue-700 transition-colors">
              {product.name}
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {product.category}
            </p>

            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-blue-600 text-white rounded-full p-1">
                <Plus size={12} strokeWidth={3} />
              </div>
            </div>
          </div>
        ))}
        
        {/* Generic Item for 'Other Supplies' */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 flex flex-col justify-center items-center text-center text-white shadow-lg shadow-blue-900/20">
          <Plus size={32} className="mb-3 text-blue-200" />
          <h3 className="font-bold text-lg leading-tight">
            And other medical supplies
          </h3>
          <p className="text-blue-200 text-sm mt-2">Contact us for full catalog</p>
        </div>
      </div>
    </div>
  );
};