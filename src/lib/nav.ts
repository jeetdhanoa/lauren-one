export interface NavItem {
  label: string;
  href: string;
  icon: string;
  hint: string;
  hero?: boolean;
}

export const nav: NavItem[] = [
  { label: "Home", href: "/home", icon: "House", hint: "Your day" },
  { label: "LIN Copilot", href: "/copilot", icon: "Sparkles", hint: "Ask anything", hero: true },
  { label: "Customers", href: "/customers", icon: "Building2", hint: "Customer 360" },
  { label: "Deal IQ", href: "/deals", icon: "Gauge", hint: "Scored opportunities" },
  { label: "Competition", href: "/competition", icon: "Swords", hint: "Win more" },
];
