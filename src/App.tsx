import { profileData } from './data/profileData';
import Avatar from './components/Avatar';
import ProfileHeader from './components/ProfileHeader';
import SocialIcons from './components/SocialIcons';
import LinkButton from './components/LinkButton';
import SkillSet from './components/SkillSet';

function App() {
  return (
    <div
      className="min-h-screen w-full flex items-start justify-center py-12 px-4"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, rgba(230,57,70,0.08) 0%, #0a0a0a 60%)',
      }}
    >
      {/* Card container */}
      <div
        className="w-full max-w-sm flex flex-col items-center gap-6"
      >

        {/* ── Avatar ── */}
        <div className="animate-fade-in-up animation-delay-100">
          <Avatar
            name={profileData.name}
            initials={profileData.avatarInitials}
            avatarUrl={profileData.avatarUrl}
          />
        </div>

        {/* ── Profile Header ── */}
        <div className="w-full animate-fade-in-up animation-delay-200">
          <ProfileHeader
            name={profileData.name}
            username={profileData.username}
            bio={profileData.bio}
          />
        </div>

        {/* ── Social Icons ── */}
        <div className="w-full animate-fade-in-up animation-delay-300">
          <SocialIcons socials={profileData.socials} />
        </div>

        {/* ── Divider ── */}
        <div
          className="w-full animate-fade-in-up animation-delay-400"
          style={{ height: '1px', background: 'linear-gradient(to right, transparent, #2a2a2a, transparent)' }}
        />

        {/* ── Links ── */}
        <div className="w-full flex flex-col gap-3 animate-fade-in-up animation-delay-500">
          {profileData.links.map((link) => (
            <LinkButton key={link.id} link={link} />
          ))}
        </div>

        {/* ── Divider ── */}
        <div
          className="w-full animate-fade-in-up animation-delay-600"
          style={{ height: '1px', background: 'linear-gradient(to right, transparent, #2a2a2a, transparent)' }}
        />

        {/* ── Skills ── */}
        <div className="w-full animate-fade-in-up animation-delay-700">
          <SkillSet skills={profileData.skills} />
        </div>

        {/* ── Footer ── */}
        <p
          className="text-xs pb-2 animate-fade-in-up animation-delay-700"
          style={{ color: '#374151' }}
        >
          © {new Date().getFullYear()} {profileData.name}
        </p>
      </div>
    </div>
  );
}

export default App;
