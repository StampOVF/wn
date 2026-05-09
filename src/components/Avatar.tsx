interface AvatarProps {
  name: string;
  initials: string;
  avatarUrl?: string;
}

export default function Avatar({ name, initials, avatarUrl }: AvatarProps) {
  return (
    <div className="relative flex items-center justify-center mx-auto w-28 h-28">
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(230,57,70,0.25) 0%, transparent 70%)',
          animation: 'pulse-ring 3s ease-in-out infinite',
        }}
      />

      {/* Avatar circle */}
      <div
        className="relative z-10 flex items-center justify-center w-24 h-24 rounded-full overflow-hidden"
        style={{
          border: '2px solid #e63946',
          boxShadow: '0 0 24px rgba(230,57,70,0.35), inset 0 0 12px rgba(0,0,0,0.5)',
        }}
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={`รูปโปรไฟล์ของ ${name}`}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback to initials if image fails to load
              (e.currentTarget as HTMLImageElement).style.display = 'none';
              const fallback = e.currentTarget.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
        ) : null}

        {/* Initials fallback — shown when no avatarUrl or image fails */}
        <div
          className="absolute inset-0 flex items-center justify-center text-3xl font-bold tracking-widest select-none"
          style={{
            background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
            color: '#e63946',
            letterSpacing: '0.12em',
            display: avatarUrl ? 'none' : 'flex',
          }}
          aria-label={`Avatar ของ ${name}`}
        >
          {initials}
        </div>
      </div>
    </div>
  );
}
