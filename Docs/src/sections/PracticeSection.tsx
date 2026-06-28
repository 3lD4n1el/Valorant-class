import { useState } from 'react';
import { Gamepad2, RotateCcw, Trophy, Star, Target, Zap } from 'lucide-react';

interface GameScenario {
  scenario: string;
  scenarioKorean: string;
  image: string;
  question: string;
  questionKorean: string;
  options: { text: string; korean: string; correct: boolean; feedback: string }[];
  hint: string;
}

const scenarios: GameScenario[] = [
  {
    scenario: 'Compra de armas',
    scenarioKorean: '무기 구매',
    image: '/weapons.png',
    question: 'Tu equipo necesita rifles. ¿Qué dices?',
    questionKorean: '팀이 소총이 필요해요. 뭐라고 하나요?',
    options: [
      { text: 'Necesitamos rifles.', korean: '소총이 필요해요.', correct: true, feedback: '¡Correcto! "Necesitamos" = We need' },
      { text: 'Yo soy rifles.', korean: '나는 소총입니다.', correct: false, feedback: 'Incorrecto. "Yo soy" = I am (identity)' },
      { text: 'Tú tienes rifles.', korean: '너는 소총을 가지고 있어.', correct: false, feedback: '"Tú tienes" = You have. No es lo que necesitas.' },
    ],
    hint: 'Usa "Necesitamos" (우리는 ~가 필요합니다) para expresar necesidad del equipo.',
  },
  {
    scenario: 'Llamada enemigo',
    scenarioKorean: '적 발견 신고',
    image: '/maps.jpg',
    question: 'Ves un enemigo en el sitio B. ¿Qué gritas?',
    questionKorean: 'B 지점에 적을 봤어요. 뭐라고 외치나요?',
    options: [
      { text: 'Yo estoy en B.', korean: '나는 B에 있어.', correct: false, feedback: 'Eso dice dónde ESTÁS tú, no el enemigo.' },
      { text: '¡Enemigo en el sitio B!', korean: '적이 B 지점에 있어!', correct: true, feedback: '¡Perfecto! Información clara del enemigo.' },
      { text: 'Nosotros somos en B.', korean: '우리는 B에 있습니다.', correct: false, feedback: '"Somos" es para identidad, no ubicación. Usa "estamos".' },
    ],
    hint: 'Para reportar enemigos: "¡Enemigo en [ubicación]!" (적이 [위치]에 있어요!)',
  },
  {
    scenario: 'Pedir ayuda',
    scenarioKorean: '도움 요청',
    image: '/abilities.png',
    question: 'Estás herido y necesitas curación. ¿Qué dices?',
    questionKorean: '다쳤고 치유가 필요해요. 뭐라고 하나요?',
    options: [
      { text: 'Yo disparo ayuda.', korean: '나는 도움을 쏩니다.', correct: false, feedback: '"Disparo" = I shoot. No tiene sentido.' },
      { text: '¿Dónde estás?', korean: '어디야?', correct: false, feedback: 'Eso pregunta ubicación, no pide ayuda.' },
      { text: 'Necesito ayuda. Estoy herido.', korean: '도움이 필요해요. 다쳤어요.', correct: true, feedback: '¡Excelente! Comunicación clara de emergencia.' },
    ],
    hint: 'Para emergencias: "Necesito ayuda" (도움이 필요해요) + explicación.',
  },
  {
    scenario: 'Estrategia de ataque',
    scenarioKorean: '공격 전략',
    image: '/agents.png',
    question: 'Quieres que todos ataquen juntos. ¿Qué orden das?',
    questionKorean: '모두가 함께 공격하길 원해요. 어떤 명령을 내리나요?',
    options: [
      { text: '¡Todos atacamos juntos!', korean: '모두 함께 공격합시다!', correct: true, feedback: '¡Perfecto! "Atacamos" = We attack (presente de nosotros).' },
      { text: 'Yo atacas solo.', korean: '너는 혼자 공격해.', correct: false, feedback: 'Confusión de pronombres. "Yo" no "atacas".' },
      { text: 'Ellos defienden.', korean: '그들은 수비합니다.', correct: false, feedback: 'Dices que ellos defienden, no que ataquen.' },
    ],
    hint: 'Para coordinar: "¡Todos [verbo en nosotros]!" (모두 [동사]합시다!)',
  },
];

export function PracticeSection() {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  const scenario = scenarios[currentScenario];

  const handleAnswer = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
    setShowFeedback(true);
    if (scenario.options[index].correct) {
      setScore(score + 1);
    }
  };

  const nextScenario = () => {
    setCompleted([...completed, currentScenario]);
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setShowHint(false);
    }
  };

  const resetAll = () => {
    setCurrentScenario(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setCompleted([]);
    setShowHint(false);
  };

  const isComplete = completed.length === scenarios.length;

  return (
    <div className="min-h-screen p-8 bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="section-number">05</div>
            <h2 className="font-teko text-5xl text-[#ECE8E1] -mt-6 relative z-10">PRÁCTICA TÁCTICA</h2>
            <p className="text-[#768079] mt-2">Pon a prueba tus conocimientos en situaciones reales del juego</p>
            <p className="korean-text">실제 게임 상황에서 지식을 테스트핳세요</p>
          </div>
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-[#00FF88]" />
            <span className="text-[#00FF88] font-teko text-xl">30 min</span>
          </div>
        </div>

        {!isComplete ? (
          <>
            {/* Progress */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 h-3 bg-[#1A242D] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#FF4655] to-[#00FF88] transition-all duration-500" 
                  style={{ width: `${(completed.length / scenarios.length) * 100}%` }} />
              </div>
              <span className="font-teko text-xl text-[#FFD700]">
                <Trophy className="w-5 h-5 inline mr-1" />
                {score}/{scenarios.length}
              </span>
            </div>

            {/* Scenario Cards */}
            <div className="flex gap-2 mb-6 overflow-x-auto">
              {scenarios.map((_s, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrentScenario(i); setSelectedAnswer(null); setShowFeedback(false); setShowHint(false); }}
                  className={`px-4 py-2 font-teko text-sm tracking-wide transition-all whitespace-nowrap
                    ${currentScenario === i 
                      ? 'bg-[#FF4655] text-white' 
                      : completed.includes(i) 
                        ? 'bg-[#00FF88]/20 text-[#00FF88]' 
                        : 'bg-[#1A242D] text-[#768079]'}`}
                >
                  {completed.includes(i) && <Star className="w-3 h-3 inline mr-1" />}
                  ESCENARIO {i + 1}
                </button>
              ))}
            </div>

            {/* Main Game Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Scenario Info */}
              <div className="card-valorant p-6 corner-accent">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-[#FF4655]" />
                  <span className="font-teko text-lg text-[#FF4655]">ESCENARIO {currentScenario + 1}</span>
                </div>

                <h3 className="font-teko text-3xl text-[#ECE8E1] mb-1">{scenario.scenario}</h3>
                <p className="text-[#768079] mb-4">{scenario.scenarioKorean}</p>

                <img src={scenario.image} alt="" className="w-full h-48 object-contain bg-[#0F1923] rounded-lg mb-6" />

                <div className="p-4 bg-[#0F1923] rounded-lg border border-[rgba(255,70,85,0.15)]">
                  <p className="text-[#ECE8E1] text-lg font-medium mb-1">{scenario.question}</p>
                  <p className="text-[#00D4FF] text-sm">{scenario.questionKorean}</p>
                </div>

                {!showHint ? (
                  <button onClick={() => setShowHint(true)} className="mt-4 text-[#768079] hover:text-[#FFD700] transition-colors flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span className="font-teko">Mostrar pista</span>
                  </button>
                ) : (
                  <div className="mt-4 p-3 bg-[rgba(255,215,0,0.1)] border border-[rgba(255,215,0,0.3)] rounded-lg slide-in">
                    <p className="text-[#FFD700] text-sm">{scenario.hint}</p>
                  </div>
                )}
              </div>

              {/* Answer Options */}
              <div>
                <div className="space-y-3 mb-6">
                  {scenario.options.map((opt, i) => {
                    const isSelected = selectedAnswer === i;
                    const showCorrect = showFeedback && opt.correct;
                    const showWrong = showFeedback && isSelected && !opt.correct;

                    return (
                      <button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        disabled={showFeedback}
                        className={`w-full p-5 text-left rounded-lg border-2 transition-all duration-200
                          ${showCorrect ? 'border-[#00FF88] bg-[rgba(0,255,136,0.1)]' : 
                            showWrong ? 'border-[#FF4655] bg-[rgba(255,70,85,0.1)]' : 
                            isSelected ? 'border-[#FF4655]' : 'border-[rgba(255,70,85,0.15)] bg-[#1A242D] hover:border-[#FF4655]/50'}`}
                      >
                        <p className="font-teko text-xl text-[#ECE8E1]">{opt.text}</p>
                        <p className="text-[#00D4FF] text-sm mt-1">{opt.korean}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Feedback */}
                {showFeedback && (
                  <div className={`p-4 rounded-lg border slide-in mb-6
                    ${scenario.options[selectedAnswer!].correct 
                      ? 'border-[#00FF88] bg-[rgba(0,255,136,0.1)]' 
                      : 'border-[#FF4655] bg-[rgba(255,70,85,0.1)]'}`}>
                    <div className="flex items-center gap-2 mb-2">
                      {scenario.options[selectedAnswer!].correct 
                        ? <Trophy className="w-5 h-5 text-[#00FF88]" /> 
                        : <Star className="w-5 h-5 text-[#FF4655]" />}
                      <span className={`font-teko text-xl ${scenario.options[selectedAnswer!].correct ? 'text-[#00FF88]' : 'text-[#FF4655]'}`}>
                        {scenario.options[selectedAnswer!].correct ? '¡CORRECTO!' : 'INCORRECTO'}
                      </span>
                    </div>
                    <p className="text-[#ECE8E1]">{scenario.options[selectedAnswer!].feedback}</p>
                  </div>
                )}

                {showFeedback && (
                  <button onClick={nextScenario} className="w-full btn-valorant flex items-center justify-center gap-2">
                    <span>{currentScenario < scenarios.length - 1 ? 'SIGUIENTE ESCENARIO' : 'VER RESULTADOS'}</span>
                    <Star className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          /* Completion Screen */
          <div className="text-center py-16">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FF4655] flex items-center justify-center">
              <Trophy className="w-16 h-16 text-white" />
            </div>
            <h3 className="font-teko text-6xl text-[#ECE8E1] mb-4">¡MISIÓN COMPLETADA!</h3>
            <p className="text-[#768079] text-xl mb-2">Práctica táctica finalizada</p>
            <p className="korean-text mb-8">전술 훈련 완료</p>

            <div className="max-w-md mx-auto mb-8">
              <div className="card-valorant p-8 corner-accent">
                <p className="text-[#768079] mb-2">TU PUNTUACIÓN / 너의 점수</p>
                <p className="font-teko text-7xl text-[#FFD700]">{score}/{scenarios.length}</p>
                <div className="mt-4 w-full h-4 bg-[#1A242D] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#FF4655] via-[#FFD700] to-[#00FF88]" 
                    style={{ width: `${(score / scenarios.length) * 100}%` }} />
                </div>
                <p className="mt-4 text-[#ECE8E1] text-lg">
                  {score === scenarios.length ? '¡Perfecto! Eres un agente de élite.' :
                   score >= scenarios.length / 2 ? '¡Buen trabajo! Sigue practicando.' :
                   'Necesitas más entrenamiento, agente.'}
                </p>
              </div>
            </div>

            <button onClick={resetAll} className="btn-valorant-outline flex items-center gap-2 mx-auto">
              <RotateCcw className="w-5 h-5" />
              <span>REPETIR PRÁCTICA</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
