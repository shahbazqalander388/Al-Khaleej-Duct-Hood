import {
  Flame,
  Wind,
  Fan,
  Home,
  Layers,
  Wrench,
  Ruler,
  ShieldCheck,
  Droplets,
  Sparkles,
  Clock,
  BadgeDollarSign,
  PhoneCall,
  ClipboardCheck,
  Hammer,
  CheckCircle2,
} from 'lucide-react';

const ICON_MAP = {
  Flame,
  Wind,
  Fan,
  Home,
  Layers,
  Wrench,
  Ruler,
  ShieldCheck,
  Droplets,
  Sparkles,
  Clock,
  BadgeDollarSign,
  PhoneCall,
  ClipboardCheck,
  Hammer,
  CheckCircle2,
};

export default function DynamicIcon({ name, className = 'h-6 w-6' }) {
  const IconComponent = ICON_MAP[name] || Wrench;
  return <IconComponent className={className} />;
}
