export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
  label: string;
}

export interface LinkItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
  color?: string;
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
  level: number; // 1-5
  color: string;
}

export interface ProfileData {
  name: string;
  username: string;
  bio: string;
  avatarInitials: string;
  avatarUrl?: string;
  links: LinkItem[];
  socials: SocialLink[];
  skills: Skill[];
}
