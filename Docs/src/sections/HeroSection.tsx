import { Target, Clock, BookOpen, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

const objectives = [
  { icon: BookOpen, text: 'Aprender vocabulario esencial del juego', korean: '(게임 필수 어휘 배우기)', color: '#FF4655' },
  { icon: Target, text: 'Dominar verbos de acción básicos', korean: '(기본 동작 동사 익히기)', color: '#00D4FF' },
  { icon: Clock, text: 'Comunicarte con tu equipo en español', korean: '(스페인어로 팀과 소통하기)', color: '#FFD700' },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1923] via-[#0F1923]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1923] via-transparent to-[#0F1923]/50" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-8 py-16">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-6">
          <span className="tag-valorant">Clase de 150 minutos</span>
          <span className="tag-valorant" style={{ color: '#00D4FF', borderColor: 'rgba(0,212,255,0.3)', backgroundColor: 'rgba(0,212,255,0.1)' }}>
            Nivel A1
          </span>
          <span className="tag-valorant" style={{ color: '#FFD700', borderColor: 'rgba(255,215,0,0.3)', backgroundColor: 'rgba(255,215,0,0.1)' }}>
            Para Coreanos
          </span>
        </div>

        {/* Title */}
        <h1 className="font-teko text-7xl md:text-8xl font-bold text-[#ECE8E1] leading-none tracking-wide mb-4 glitch-text" data-text="ESPAÑOL TÁCTICO">
          ESPAÑOL TÁCTICO
        </h1>
        <h2 className="font-teko text-5xl md:text-6xl font-semibold text-[#FF4655] leading-none tracking-wide mb-6">
          VALORANT EDITION
        </h2>

        {/* Description */}
        <p className="text-xl text-[#ECE8E1]/80 max-w-2xl mb-2 font-inter leading-relaxed">
          Aprende español jugando. Una clase inmersiva donde cada palabra, cada verbo y cada frase 
          están conectados con el mundo de Valorant.
        </p>
        <p className="text-base text-[#768079] max-w-2xl mb-10 font-inter">
          게임하면서 스페인어를 배워보세요. 발로란트 세계와 연결된 몰입형 수업입니다.
        </p>

        {/* Student Profile */}
        <div className="flex items-center gap-6 mb-12 p-4 bg-[#1A242D]/60 rounded-lg border border-[rgba(255,70,85,0.15)] max-w-lg">
          <img src="/student.jpg" alt="Estudiante" className="w-20 h-24 object-cover rounded" style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 85%, 90% 100%, 0 100%, 0 15%)' }} />
          <div>
            <h3 className="font-teko text-2xl text-[#ECE8E1]">Perfil del Agente</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              <span className="text-[#768079]">Nombre: <span className="text-[#ECE8E1]">Min-jun</span></span>
              <span className="text-[#768079]">Edad: <span className="text-[#ECE8E1]">14 años</span></span>
              <span className="text-[#768079]">Nacionalidad: <span className="text-[#ECE8E1]">Coreano</span></span>
              <span className="text-[#768079]">Nivel: <span className="text-[#FF4655]">A1</span></span>
              <span className="text-[#768079]">Rango: <span className="text-[#FFD700]">Bronce</span></span>
              <span className="text-[#768079]">Agente fav: <span className="text-[#00D4FF]">Jett</span></span>
            </div>
          </div>
        </div>

        {/* Objectives */}
        <div className="mb-12">
          <h3 className="font-teko text-3xl text-[#ECE8E1] mb-6 red-line-left">OBJETIVOS DE LA MISIÓN</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {objectives.map((obj, i) => {
              const Icon = obj.icon;
              return (
                <div key={i} className="card-valorant p-6 corner-accent group cursor-pointer"
                  style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded" 
                      style={{ backgroundColor: `${obj.color}15`, border: `1px solid ${obj.color}30` }}>
                      <Icon className="w-6 h-6" style={{ color: obj.color }} />
                    </div>
                    <div>
                      <p className="text-[#ECE8E1] font-medium">{obj.text}</p>
                      <p className="korean-text mt-1">{obj.korean}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <button onClick={() => onNavigate('vocabulary')} className="btn-valorant flex items-center gap-3 group">
          <span>INICIAR MISIÓN</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        <p className="text-[#768079] text-sm mt-3 ml-4">미션 시작하기</p>
      </div>
    </div>
  );
}
