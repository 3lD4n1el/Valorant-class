import { useState } from 'react';
import { MessageSquare, Volume2, Users, Headphones, Mic } from 'lucide-react';

interface Dialogue {
  situation: string;
  situationKorean: string;
  color: string;
  lines: { speaker: string; text: string; korean: string; translation: string }[];
}

const dialogues: Dialogue[] = [
  {
    situation: 'INICIO DE RONDA - Compra',
    situationKorean: '라운드 시작 - 구매',
    color: '#FF4655',
    lines: [
      { speaker: 'Jett', text: '¿Alguien tiene dinero?', korean: '누구 돈 있어?', translation: 'Does anyone have money?' },
      { speaker: 'Sage', text: 'Yo tengo cien créditos.', korean: '나 100 크레딧 있어.', translation: 'I have 100 credits.' },
      { speaker: 'Jett', text: 'Compra un arma para mí, por favor.', korean: '나 무기 하나 사줘, 제발.', translation: 'Buy a weapon for me, please.' },
      { speaker: 'Sage', text: 'Sí, aquí tienes un rifle.', korean: '응, 여기 소총 있어.', translation: 'Yes, here is a rifle.' },
    ],
  },
  {
    situation: 'CALL OUTS - Información enemiga',
    situationKorean: '콜아웃 - 적 정보',
    color: '#00D4FF',
    lines: [
      { speaker: 'Phoenix', text: '¡Enemigo en el sitio A!', korean: '적이 A 지점에 있어!', translation: 'Enemy at site A!' },
      { speaker: 'Brimstone', text: '¿Cuántos enemigos ves?', korean: '적 몇 명 보여?', translation: 'How many enemies do you see?' },
      { speaker: 'Phoenix', text: 'Veo dos enemigos.', korean: '적 두 명 보여.', translation: 'I see two enemies.' },
      { speaker: 'Brimstone', text: '¡Todos al sitio A! ¡Rápido!', korean: '모두 A 지점으로! 빨리!', translation: 'Everyone to site A! Fast!' },
    ],
  },
  {
    situation: 'ESTRATEGIA - Plan de ataque',
    situationKorean: '전략 - 공격 계획',
    color: '#FFD700',
    lines: [
      { speaker: 'Omen', text: 'Vamos a atacar por la izquierda.', korean: '왼쪽으로 공격하자.', translation: 'Let\'s attack from the left.' },
      { speaker: 'Raze', text: 'Yo uso mi granada primero.', korean: '내가 수류탄 먼저 쓸게.', translation: 'I use my grenade first.' },
      { speaker: 'Omen', text: 'Buena idea. Yo teleporto detrás.', korean: '좋은 생각이야. 내가 뒤로 텔레포트할게.', translation: 'Good idea. I teleport behind.' },
      { speaker: 'Raze', text: '¡Vamos! ¡A ganar!', korean: '가자! 이기자!', translation: 'Let\'s go! Let\'s win!' },
    ],
  },
  {
    situation: 'EMERGENCIA - Pedir ayuda',
    situationKorean: '비상 - 도움 요청',
    color: '#00FF88',
    lines: [
      { speaker: 'Reyna', text: '¡Ayuda! Estoy herida.', korean: '도와줘! 다쳤어.', translation: 'Help! I am injured.' },
      { speaker: 'Sage', text: '¿Dónde estás?', korean: '어디야?', translation: 'Where are you?' },
      { speaker: 'Reyna', text: 'Estoy en medio del mapa.', korean: '맵 중앙에 있어.', translation: 'I am in the middle of the map.' },
      { speaker: 'Sage', text: 'Voy a curarte. Espera.', korean: '치료하러 갈게. 기다려.', translation: 'I am going to heal you. Wait.' },
    ],
  },
];

export function DialoguesSection() {
  const [activeDialogue, setActiveDialogue] = useState(0);
  const [showTranslation, setShowTranslation] = useState<number[]>([]);
  const [roleplayMode, setRoleplayMode] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [showKorean, setShowKorean] = useState(true);

  const dialogue = dialogues[activeDialogue];

  const toggleTranslation = (index: number) => {
    setShowTranslation(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const nextLine = () => {
    if (currentLine < dialogue.lines.length - 1) {
      setCurrentLine(currentLine + 1);
    } else {
      setCurrentLine(0);
      setRoleplayMode(false);
    }
  };

  return (
    <div className="min-h-screen p-8 bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="section-number">04</div>
            <h2 className="font-teko text-5xl text-[#ECE8E1] -mt-6 relative z-10">DIÁLOGOS & CALL OUTS</h2>
            <p className="text-[#768079] mt-2">Frases esenciales para comunicarte con tu equipo</p>
            <p className="korean-text">팀과 소통하기 위한 필수 문장들</p>
          </div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#FFD700]" />
            <span className="text-[#FFD700] font-teko text-xl">25 min</span>
          </div>
        </div>

        {/* Dialogue Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
          {dialogues.map((d, i) => (
            <button
              key={i}
              onClick={() => { setActiveDialogue(i); setShowTranslation([]); setRoleplayMode(false); setCurrentLine(0); }}
              className={`p-4 text-left transition-all duration-200
                ${activeDialogue === i 
                  ? 'text-white border-2' 
                  : 'bg-[#1A242D] text-[#768079] border-2 border-transparent hover:border-[#FF4655]/30'}`}
              style={activeDialogue === i ? { backgroundColor: `${d.color}20`, borderColor: d.color } : {}}
            >
              <div className="font-teko text-lg leading-tight" style={{ color: activeDialogue === i ? d.color : '#768079' }}>
                {d.situation.split(' - ')[0]}
              </div>
              <div className="text-xs text-[#768079] mt-1">{d.situation.split(' - ')[1]}</div>
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Dialogue Lines */}
          <div className="lg:col-span-2">
            <div className="card-valorant p-6 corner-accent">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dialogue.color }} />
                  <h3 className="font-teko text-2xl text-[#ECE8E1]">{dialogue.situation}</h3>
                </div>
                <span className="text-[#768079] text-sm">{dialogue.situationKorean}</span>
              </div>

              {!roleplayMode ? (
                <div className="space-y-3">
                  {dialogue.lines.map((line, i) => (
                    <div 
                      key={i} 
                      onClick={() => toggleTranslation(i)}
                      className="p-4 bg-[#0F1923] rounded-lg border border-[rgba(255,70,85,0.1)] cursor-pointer hover:border-[rgba(255,70,85,0.3)] transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center font-teko text-sm text-white shrink-0"
                          style={{ backgroundColor: dialogue.color }}>
                          {line.speaker[0]}
                        </div>
                        <div className="flex-1">
                          <p className="text-[#768079] text-xs mb-1">{line.speaker}</p>
                          <p className="text-[#ECE8E1] text-lg font-medium">"{line.text}"</p>
                          {showKorean && (
                            <p className="text-[#00D4FF] text-sm mt-1">{line.korean}</p>
                          )}
                          {showTranslation.includes(i) && (
                            <p className="text-[#FFD700] text-sm mt-2 slide-in">{line.translation}</p>
                          )}
                        </div>
                        <Volume2 className="w-5 h-5 text-[#768079] group-hover:text-[#FF4655] transition-colors shrink-0 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="mb-8">
                    <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4"
                      style={{ backgroundColor: dialogue.color }}>
                      <Mic className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-[#768079] mb-2">Tu turno / 너의 차례</p>
                    <h4 className="font-teko text-4xl text-[#ECE8E1] mb-2">
                      {dialogue.lines[currentLine].speaker}
                    </h4>
                    <p className="text-2xl text-[#ECE8E1] mb-2">"{dialogue.lines[currentLine].text}"</p>
                    <p className="text-[#00D4FF]">{dialogue.lines[currentLine].korean}</p>
                  </div>
                  <button onClick={nextLine} className="btn-valorant">
                    {currentLine < dialogue.lines.length - 1 ? 'SIGUIENTE' : 'FINALIZAR'}
                  </button>
                  <p className="korean-text mt-2">
                    {currentLine < dialogue.lines.length - 1 ? '다음' : '끝'}
                  </p>
                </div>
              )}

              {!roleplayMode && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[rgba(255,70,85,0.1)]">
                  <button
                    onClick={() => setShowKorean(!showKorean)}
                    className="flex items-center gap-2 text-[#768079] hover:text-[#ECE8E1] transition-colors"
                  >
                    <Headphones className="w-4 h-4" />
                    <span className="font-teko">{showKorean ? 'OCULTAR' : 'MOSTRAR'} COREANO</span>
                  </button>
                  <button
                    onClick={() => setRoleplayMode(true)}
                    className="flex items-center gap-2 btn-valorant-outline text-sm"
                  >
                    <Users className="w-4 h-4" />
                    <span>MODO ROLEPLAY</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Phrases */}
          <div className="card-valorant p-6 corner-accent">
            <h4 className="font-teko text-2xl text-[#ECE8E1] mb-4 red-line-left">FRASES RÁPIDAS</h4>
            <p className="korean-text mb-4">빠른 문장들</p>

            {[
              { es: '¡Vamos!', kr: '가자!', en: 'Let\'s go!' },
              { es: '¡Cuidado!', kr: '조심해!', en: 'Careful!' },
              { es: 'Buen trabajo', kr: '잘했어!', en: 'Good job!' },
              { es: 'Necesito ayuda', kr: '도움이 필요해', en: 'I need help' },
              { es: 'Gracias', kr: '고마워', en: 'Thanks' },
              { es: 'Lo siento', kr: '미안', en: 'Sorry' },
              { es: '¡Buena suerte!', kr: '행운을 빌어!', en: 'Good luck!' },
              { es: '¡Victoria!', kr: '승리!', en: 'Victory!' },
            ].map((phrase, i) => (
              <div key={i} className="p-3 mb-2 bg-[#0F1923] rounded border border-[rgba(255,70,85,0.1)] hover:border-[#FF4655]/40 transition-all cursor-pointer group">
                <p className="text-[#ECE8E1] font-medium flex items-center gap-2">
                  <Volume2 className="w-3 h-3 text-[#FF4655] opacity-0 group-hover:opacity-100 transition-opacity" />
                  {phrase.es}
                </p>
                <p className="text-[#00D4FF] text-xs mt-1">{phrase.kr}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
