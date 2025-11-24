import { LucideIcon } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  category: 'Medicine' | 'Supply' | 'Topical' | 'Syrup';
  icon: LucideIcon;
  color: string;
}

export interface ContactDetail {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  icon: LucideIcon;
  primary?: boolean;
}