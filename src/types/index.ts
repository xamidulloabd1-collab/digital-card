export type CardType =
  | "personal" | "professional" | "freelancer" | "company"
  | "creative" | "event" | "minimal" | "resume";

export interface SocialLink { platform: string; url: string; }

export interface CardTheme {
  bg: string; surface: string; primary: string; accent: string;
  text: string; muted: string;
  fontHeading: "sans" | "serif" | "mono";
  fontBody: "sans" | "serif" | "mono";
  radius: number;
  shadow: "none" | "sm" | "md" | "lg";
  align: "left" | "center";
  layout: "vertical" | "horizontal" | "hero";
}

export interface DigitalCard {
  id: string; slug: string; name: string; title: string; company: string;
  avatar: string; logo: string; bio: string;
  phone: string; email: string; website: string; location: string; address: string;
  socials: SocialLink[];
  cardType: CardType; templateId: string; theme: CardTheme;
  visibleFields: string[];
  favorite: boolean; archived: boolean; isDefault: boolean;
  createdAt: number; updatedAt: number;
}

export interface ProfileSection {
  id: string; type: string; title: string; content: string;
  visible: boolean; order: number;
}

export interface PortfolioBlock {
  id: string;
  type: "gallery" | "project" | "service" | "achievement" | "testimonial" | "timeline" | "stats" | "video" | "text";
  title: string; content: string; image?: string; order: number;
}

export interface Contact {
  id: string; name: string; company: string; title: string;
  phone: string; email: string; website: string;
  tags: string[]; notes: string; favorite: boolean; createdAt: number;
}

export interface ActivityEvent {
  id: string;
  type: "card_created" | "profile_updated" | "design_changed" | "qr_generated"
      | "contact_exported" | "card_viewed" | "action_clicked";
  cardId?: string; label: string; timestamp: number;
}

export interface CardTemplate {
  id: string; name: string; category: string; preview: CardTheme;
}
