import type { Skill } from '../types';

interface SkillSetProps {
  skills: Skill[];
}

export default function SkillSet({ skills }: SkillSetProps) {
  return (
    <div className="w-full">
      <h2
        className="text-xs font-semibold uppercase tracking-widest mb-4 text-center"
        style={{ color: '#4b5563' }}
      >
        Skills &amp; Tools
      </h2>
      <div className="grid grid-cols-4 gap-3">
        {skills.map((skill) => (
          <div
            key={skill.id}
            id={`skill-${skill.id}`}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all duration-300 cursor-default"
            style={{
              background: '#111111',
              border: '1px solid #2a2a2a',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLDivElement;
              el.style.borderColor = skill.color;
              el.style.background = '#1a1a1a';
              el.style.transform = 'translateY(-4px)';
              el.style.boxShadow = `0 8px 20px ${skill.color}33`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLDivElement;
              el.style.borderColor = '#2a2a2a';
              el.style.background = '#111111';
              el.style.transform = 'translateY(0)';
              el.style.boxShadow = 'none';
            }}
          >
            <span className="text-2xl" role="img" aria-label={skill.name}>
              {skill.icon}
            </span>
            <span className="text-[10px] font-medium text-center leading-tight" style={{ color: '#9ca3af' }}>
              {skill.name}
            </span>
            {/* Level dots */}
            <div className="flex gap-0.5 mt-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1 h-1 rounded-full"
                  style={{
                    background: i < skill.level ? skill.color : '#2a2a2a',
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
