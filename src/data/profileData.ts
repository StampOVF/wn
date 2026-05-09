import type { ProfileData } from '../types';

export const profileData: ProfileData = {
  name: 'Stamp_wn',
  username: '@stamp_wn',
  bio: 'Full-Stack Developer & UI/UX Enthusiast 🚀\Cyber Security Student 🔐',
  avatarInitials: 'Wn',
  avatarUrl: '/Profile.jpg',

  socials: [
    {
      id: 'instagram',
      platform: 'Instagram',
      url: 'https://instagram.com/alexstamp',
      icon: '📸',
      label: 'Follow on Instagram',
    },
    {
      id: 'github',
      platform: 'GitHub',
      url: 'https://github.com/alexstamp',
      icon: '🐙',
      label: 'GitHub',
    },
    {
      id: 'twitter',
      platform: 'X / Twitter',
      url: 'https://twitter.com/alexstamp',
      icon: '𝕏',
      label: 'Twitter',
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/alexstamp',
      icon: '💼',
      label: 'LinkedIn',
    },
  ],

  links: [
    {
      id: 'instagram-main',
      title: 'Instagram',
      description: 'ติดตามผลงานและ Content ล่าสุด',
      url: 'https://instagram.com/alexstamp',
      icon: '📸',
      color: '#e63946',
    },
    {
      id: 'portfolio',
      title: 'Portfolio Website',
      description: 'ดูผลงานทั้งหมดของผม',
      url: '#',
      icon: '🌐',
      color: '#6b7280',
    },
    {
      id: 'blog',
      title: 'Blog & Articles',
      description: 'บทความเกี่ยวกับ Tech และ Dev',
      url: '#',
      icon: '✍️',
      color: '#4b5563',
    },
    {
      id: 'contact',
      title: 'ติดต่อผม',
      description: 'สนใจร่วมงาน? มาคุยกัน!',
      url: 'mailto:alex@example.com',
      icon: '📬',
      color: '#b52330',
    },
  ],

  skills: [
    { id: 'react', name: 'React', icon: '⚛️', level: 5, color: '#61dafb' },
    { id: 'typescript', name: 'TypeScript', icon: '🔷', level: 4, color: '#3178c6' },
    { id: 'node', name: 'Node.js', icon: '🟢', level: 4, color: '#68a063' },
    { id: 'tailwind', name: 'Tailwind', icon: '🎨', level: 5, color: '#38bdf8' },
    { id: 'python', name: 'Python', icon: '🐍', level: 3, color: '#f7c948' },
    { id: 'figma', name: 'Figma', icon: '🖌️', level: 4, color: '#a259ff' },
    { id: 'docker', name: 'Docker', icon: '🐳', level: 3, color: '#2496ed' },
    { id: 'git', name: 'Git', icon: '🌿', level: 5, color: '#f05032' },
  ],
};
