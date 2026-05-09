import type { LinkItem } from '../types';

interface LinkButtonProps {
  link: LinkItem;
}

export default function LinkButton({ link }: LinkButtonProps) {
  return (
    <a
      id={`link-${link.id}`}
      href={link.url}
      target={link.url.startsWith('mailto') ? '_self' : '_blank'}
      rel="noopener noreferrer"
      className="group flex items-center gap-4 w-full rounded-xl px-5 py-4 transition-all duration-300"
      style={{
        background: '#111111',
        border: '1px solid #2a2a2a',
        textDecoration: 'none',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = link.color ?? '#e63946';
        el.style.background = '#1a1a1a';
        el.style.transform = 'translateX(6px)';
        el.style.boxShadow = `0 4px 20px ${link.color ?? '#e63946'}33`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = '#2a2a2a';
        el.style.background = '#111111';
        el.style.transform = 'translateX(0)';
        el.style.boxShadow = 'none';
      }}
    >
      {/* Icon */}
      <span
        className="flex items-center justify-center w-10 h-10 rounded-lg text-xl shrink-0"
        style={{ background: '#1f1f1f', border: '1px solid #2a2a2a' }}
      >
        <span role="img" aria-hidden="true">{link.icon}</span>
      </span>

      {/* Text */}
      <div className="flex-1 text-left">
        <p className="text-sm font-semibold" style={{ color: '#f1f1f1' }}>
          {link.title}
        </p>
        <p className="text-xs mt-0.5" style={{ color: '#6b7280' }}>
          {link.description}
        </p>
      </div>

      {/* Arrow */}
      <span
        className="text-sm transition-transform duration-300 group-hover:translate-x-1"
        style={{ color: '#4b5563' }}
      >
        →
      </span>
    </a>
  );
}
