import { useState } from 'react';
import { Zap, Play, Pause, RotateCcw } from 'lucide-react';

interface Verb {
  infinitive: string;
  korean: string;
  english: string;
  conjugation: {
    yo: string;
    tu: string;
    el: string;
    nosotros: string;
    ellos: string;
  };
  example: string;
  exampleKorean: string;
  color: string;
}

const verbs: Verb[] = [
  {
    infinitive: 'Disparar',
    korean: '쏘다',
    english: 'To shoot',
    conjugation: { yo: 'disparo', tu: 'disparas', el: 'dispara', nosotros: 'disparamos', ellos: 'disparan' },
    example: 'Yo disparo al enemigo.',
    exampleKorean: '저는 적을 쏩니다.',
    color: '#FF4655',
  },
  {
    infinitive: 'Correr',
    korean: '뛰다',
    english: 'To run',
    conjugation: { yo: 'corro', tu: 'corres', el: 'corre', nosotros: 'corremos', ellos: 'corren' },
    example: 'Corre hacia el sitio B.',
    exampleKorean: 'B 지점으로 뛰어가.',
    color: '#00D4FF',
  },
  {
    infinitive: 'Saltar',
    korean: '점프하다',
    english: 'To jump',
    conjugation: { yo: 'salto', tu: 'saltas', el: 'salta', nosotros: 'saltamos', ellos: 'saltan' },
    example: 'Salta por encima del muro.',
    exampleKorean: '벽을 넘어 점프해.',
    color: '#FFD700',
  },
  {
    infinitive: 'Defender',
    korean: '수비하다',
    english: 'To defend',
    conjugation: { yo: 'defiendo', tu: 'defiendes', el: 'defiende', nosotros: 'defendemos', ellos: 'defienden' },
    example: 'Nosotros defendemos el sitio.',
    exampleKorean: '우리는 지점을 수비합니다.',
    color: '#00FF88',
  },
  {
    infinitive: 'Atacar',
    korean: '공격하다',
    english: 'To attack',
    conjugation: { yo: 'ataco', tu: 'atacas', el: 'ataca', nosotros: 'atacamos', ellos: 'atacan' },
    example: 'El equipo ataca por la izquierda.',
    exampleKorean: '팀이 왼쪽으로 공격합니다.',
    color: '#FF6B35',
  },
  {
    infinitive: 'Curar',
    korean: '치유하다',
    english: 'To heal',
    conjugation: { yo: 'curo', tu: 'curas', el: 'cura', nosotros: 'curamos', ellos: 'curan' },
    example: 'Sage cura a sus aliados.',
    exampleKorean: '세이지가 동료들을 치유합니다.',
    color: '#FF69B4',
  },
  {
    infinitive: 'Ver',
    korean: '보다',
    english: 'To see',
    conjugation: { yo: 'veo', tu: 'ves', el: 've', nosotros: 'vemos', ellos: 'ven' },
    example: 'Veo al enemigo en medio.',
    exampleKorean: '적이 중앙에 있는 게 보여.',
    color: '#9B59B6',
  },
  {
    infinitive: 'Usar',
    korean: '사용하다',
    english: 'To use',
    conjugation: { yo: 'uso', tu: 'usas', el: 'usa', nosotros: 'usamos', ellos: 'usan' },
    example: 'Usa tu habilidad especial.',
    exampleKorean: '특수 스킬을 사용해.',
    color: '#1ABC9C',
  },
];

export function VerbsSection() {
  const [activeVerb, setActiveVerb] = useState(0);
  const [showConjugation, setShowConjugation] = useState(false);
  const [practiceMode, setPracticeMode] = useState(false);
  const [currentPronoun, setCurrentPronoun] = useState(0);

  const pronouns = [
    { label: 'yo', korean: '나는' },
    { label: 'tú', korean: '너는' },
    { label: 'él/ella', korean: '그/그녀는' },
    { label: 'nosotros', korean: '우리는' },
    { label: 'ellos', korean: '그들은' },
  ];

  const verb = verbs[activeVerb];

  return (
    <div className="min-h-screen p-8 bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="section-number">02</div>
            <h2 className="font-teko text-5xl text-[#ECE8E1] -mt-6 relative z-10">VERBOS DE ACCIÓN</h2>
            <p className="text-[#768079] mt-2">Los verbos más importantes para dominar el campo de batalla</p>
            <p className="korean-text">전장을 지배하는 가장 중요한 동사들</p>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#FFD700]" />
            <span className="text-[#FFD700] font-teko text-xl">20 min</span>
          </div>
        </div>

        {/* Verb Selector */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 flex-wrap">
          {verbs.map((v, i) => (
            <button
              key={i}
              onClick={() => { setActiveVerb(i); setShowConjugation(false); }}
              className={`px-4 py-2 font-teko text-lg tracking-wide transition-all duration-200 whitespace-nowrap
                ${activeVerb === i 
                  ? 'text-white' 
                  : 'bg-[#1A242D] text-[#768079] hover:text-[#ECE8E1]'}`}
              style={activeVerb === i ? { backgroundColor: v.color } : {}}
            >
              {v.infinitive.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Verb Display */}
          <div className="card-valorant p-8 corner-accent relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full blur-3xl" 
              style={{ backgroundColor: verb.color }} />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full pulse-red" style={{ backgroundColor: verb.color }} />
                <span className="font-teko text-lg text-[#768079] tracking-wider">VERBO ACTIVO</span>
              </div>

              <h3 className="font-teko text-7xl text-[#ECE8E1] leading-none mb-2">{verb.infinitive}</h3>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl text-[#00D4FF] font-medium">{verb.korean}</span>
                <span className="text-[#768079]">|</span>
                <span className="text-xl text-[#768079]">{verb.english}</span>
              </div>

              <div className="p-4 bg-[#0F1923] rounded-lg border border-[rgba(255,70,85,0.15)] mb-6">
                <p className="text-[#ECE8E1] text-lg italic">"{verb.example}"</p>
                <p className="korean-text mt-2">{verb.exampleKorean}</p>
              </div>

              <button
                onClick={() => setShowConjugation(!showConjugation)}
                className="btn-valorant-outline text-sm flex items-center gap-2"
              >
                {showConjugation ? 'OCULTAR' : 'VER'} CONJUGACIÓN
              </button>
            </div>
          </div>

          {/* Conjugation Table */}
          <div className={`transition-all duration-500 ${showConjugation ? 'opacity-100' : 'opacity-50'}`}>
            {showConjugation && (
              <div className="card-valorant p-6 corner-accent slide-in">
                <h4 className="font-teko text-2xl text-[#ECE8E1] mb-4 red-line-left">
                  CONJUGACIÓN EN PRESENTE
                </h4>
                <div className="space-y-3">
                  {pronouns.map((p, i) => {
                    const key = p.label === 'él/ella' ? 'el' : p.label === 'ellos' ? 'ellos' : p.label === 'tú' ? 'tu' : p.label as string;
                    return (
                      <div key={i} className="flex items-center justify-between p-3 bg-[#0F1923] rounded border border-[rgba(255,70,85,0.1)]">
                        <div className="flex items-center gap-3">
                          <span className="font-teko text-xl text-[#FF4655] w-20">{p.label}</span>
                          <span className="text-[#768079] text-sm">{p.korean}</span>
                        </div>
                        <span className="font-teko text-2xl" style={{ color: verb.color }}>
                          {verb.conjugation[key as keyof typeof verb.conjugation]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Practice Mode */}
            <div className="mt-6 card-valorant p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-teko text-2xl text-[#ECE8E1]">MODO PRÁCTICA</h4>
                <button
                  onClick={() => setPracticeMode(!practiceMode)}
                  className="flex items-center gap-2 text-[#FF4655] hover:text-[#ff5e6b] transition-colors"
                >
                  {practiceMode ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span className="font-teko">{practiceMode ? 'PAUSAR' : 'INICIAR'}</span>
                </button>
              </div>

              {practiceMode && (
                <div className="slide-in">
                  <div className="text-center mb-4">
                    <p className="text-[#768079] mb-2">Conjuga el verbo <span className="text-[#ECE8E1] font-bold">{verb.infinitive}</span></p>
                    <p className="korean-text">동사를 변형하세요</p>
                  </div>
                  <div className="flex justify-center gap-2 mb-4">
                    {pronouns.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPronoun(i)}
                        className={`px-3 py-2 font-teko text-lg transition-all
                          ${currentPronoun === i 
                            ? 'bg-[#FF4655] text-white' 
                            : 'bg-[#1A242D] text-[#768079] hover:text-[#ECE8E1]'}`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <div className="text-center p-4 bg-[#0F1923] rounded-lg border border-[rgba(255,70,85,0.2)]">
                    <p className="font-teko text-3xl" style={{ color: verb.color }}>
                      {verb.conjugation[Object.keys(verb.conjugation)[currentPronoun] as keyof typeof verb.conjugation]}
                    </p>
                    <p className="korean-text mt-2">{pronouns[currentPronoun].korean} {verb.korean}</p>
                  </div>
                  <button
                    onClick={() => setCurrentPronoun(Math.floor(Math.random() * 5))}
                    className="w-full mt-4 flex items-center justify-center gap-2 text-[#768079] hover:text-[#ECE8E1] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span className="font-teko">Aleatorio</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
