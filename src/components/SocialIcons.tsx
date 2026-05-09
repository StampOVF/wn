import type { SocialLink } from '../types';

interface SocialIconsProps {
  socials: SocialLink[];
}

export default function SocialIcons({ socials }: SocialIconsProps) {
  return (
    <div className="flex items-center justify-center gap-3 flex-wrap mt-5">
      {socials.map((social) => (
        <a
          key={social.id}
          id={`social-${social.id}`}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          title={social.platform}
          className="group flex items-center justify-center w-10 h-10 rounded-full text-lg transition-all duration-300"
          style={{
            background: '#1a1a1a',
            border: '1px solid #2a2a2a',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = '#e63946';
            (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 12px rgba(230,57,70,0.4)';
            (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px) scale(1.1)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = '#2a2a2a';
            (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
            (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0) scale(1)';
          }}
        >
          <span role="img" aria-hidden="true">{social.icon}</span>
        </a>
      ))}
    </div>
  );
}
