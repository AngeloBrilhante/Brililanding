import {
  // pet / genéricos
  Scissors,
  Stethoscope,
  Syringe,
  Home,
  GraduationCap,
  Truck,
  PawPrint,
  Heart,
  ShoppingBag,
  Sparkles,
  // saúde
  Activity,
  HeartPulse,
  Baby,
  Brain,
  Eye,
  Microscope,
  ShieldCheck,
  Pill,
  Cross,
  // gastronomia
  Beef,
  Wine,
  Beer,
  Coffee,
  Utensils,
  ChefHat,
  Flame,
  Music,
  Users,
  // beleza
  Flower2,
  Gem,
  Hand,
  Droplet,
  Palette,
  Brush,
  // serviços / obras
  Hammer,
  Wrench,
  Zap,
  Ruler,
  HardHat,
  Leaf,
  // varejo
  Package,
  Tag,
  CreditCard,
  RefreshCw,
  Shirt,
  Watch,
  Car,
  Clock,
  type LucideIcon,
} from "lucide-react";

/**
 * Mapa de ícones para os serviços dos templates.
 * O config guarda só a string (ex.: "scissors"); aqui resolvemos o componente.
 * Fallback: Sparkles.
 */
const map: Record<string, LucideIcon> = {
  // pet / genéricos
  scissors: Scissors,
  stethoscope: Stethoscope,
  syringe: Syringe,
  home: Home,
  graduation: GraduationCap,
  truck: Truck,
  paw: PawPrint,
  heart: Heart,
  shop: ShoppingBag,
  sparkles: Sparkles,
  // saúde
  activity: Activity,
  pulse: HeartPulse,
  baby: Baby,
  brain: Brain,
  eye: Eye,
  microscope: Microscope,
  shield: ShieldCheck,
  pill: Pill,
  cross: Cross,
  // gastronomia
  beef: Beef,
  wine: Wine,
  beer: Beer,
  coffee: Coffee,
  utensils: Utensils,
  chef: ChefHat,
  flame: Flame,
  music: Music,
  users: Users,
  // beleza
  flower: Flower2,
  gem: Gem,
  hand: Hand,
  droplet: Droplet,
  palette: Palette,
  brush: Brush,
  // serviços / obras
  hammer: Hammer,
  wrench: Wrench,
  zap: Zap,
  ruler: Ruler,
  hardhat: HardHat,
  leaf: Leaf,
  // varejo
  package: Package,
  tag: Tag,
  card: CreditCard,
  refresh: RefreshCw,
  shirt: Shirt,
  watch: Watch,
  car: Car,
  clock: Clock,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = map[name] ?? Sparkles;
  return <Icon className={className} />;
}
