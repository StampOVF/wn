interface ProfileHeaderProps {
  name: string;
  username: string;
  bio: string;
}

export default function ProfileHeader({ name, username, bio }: ProfileHeaderProps) {
  return (
    <div className="text-center mt-4">
      <h1
        className="text-2xl font-bold tracking-tight"
        style={{ color: '#f1f1f1' }}
      >
        {name}
      </h1>
      <p
        className="text-sm font-medium mt-1"
        style={{ color: '#e63946', letterSpacing: '0.05em' }}
      >
        {username}
      </p>
      <p
        className="text-sm mt-3 leading-relaxed whitespace-pre-line"
        style={{ color: '#9ca3af', maxWidth: '280px', margin: '12px auto 0' }}
      >
        {bio}
      </p>
    </div>
  );
}
