import { useState } from 'react';
import { Brain, Check, X, ArrowRight } from 'lucide-react';

interface GrammarRule {
  title: string;
  titleKorean: string;
  explanation: string;
  explanationKorean: string;
  examples: { spanish: string; korean: string; highlight: string }[];
  color: string;
}

const grammarRules: GrammarRule[] = [
  {
    title: 'SER vs ESTAR',
    titleKorean: 'SER와 ESTAR의 차이',
    explanation: 'SER = Identidad permanente (quién eres). ESTAR = Estado temporal (cómo estás, dónde estás).',
    explanationKorean: 'SER는 영원한 정체성, ESTAR는 일시적인 상태입니다.',
    examples: [
      { spanish: 'Yo SOY un duelista.', korean: '저는 결투가입니다.', highlight: 'SOY' },
      { spanish: 'Yo ESTOY en el sitio A.', korean: '저는 A 지점에 있습니다.', highlight: 'ESTOY' },
      { spanish: 'Él ES un buen jugador.', korean: '그는 좋은 플레이어입니다.', highlight: 'ES' },
      { spanish: 'Él ESTÁ herido.', korean: '그는 다쳤습니다.', highlight: 'ESTÁ' },
    ],
    color: '#FF4655',
  },
  {
    title: 'TENER (Tener)',
    titleKorean: 'TENER (가지다)',
    explanation: 'Usamos TENER para posesión y necesidades. "Yo tengo" = tengo algo.',
    explanationKorean: 'TENER는 소유와 필요를 표현합니다.',
    examples: [
      { spanish: 'Yo TENGO un rifle.', korean: '저는 소총이 있습니다.', highlight: 'TENGO' },
      { spanish: 'Nosotros TENEMOS escudo.', korean: '우리는 방패가 있습니다.', highlight: 'TENEMOS' },
      { spanish: '¿TÚ TIENES dinero?', korean: '너는 돈이 있니?', highlight: 'TIENES' },
      { spanish: 'Ellos TIENEN la spike.', korean: '그들은 스파이크를 가지고 있습니다.', highlight: 'TIENEN' },
    ],
    color: '#00D4FF',
  },
  {
    title: 'ARTÍCULOS (El / La)',
    titleKorean: '관사 (El / La)',
    explanation: 'El = masculino, La = femenino. Todo sustantivo en español tiene género.',
    explanationKorean: 'El은 남성, La는 여성입니다. 모든 명사는 성별이 있습니다.',
    examples: [
      { spanish: 'EL agente (masc.)', korean: '그 요원', highlight: 'EL' },
      { spanish: 'LA habilidad (fem.)', korean: '그 스킬', highlight: 'LA' },
      { spanish: 'EL mapa (masc.)', korean: '그 맵', highlight: 'EL' },
      { spanish: 'LA victoria (fem.)', korean: '그 승리', highlight: 'LA' },
    ],
    color: '#FFD700',
  },
  {
    title: 'PRONOMBRES',
    titleKorean: '인칭대명사',
    explanation: 'Los pronombres personales son fundamentales para formar oraciones.',
    explanationKorean: '인칭대명사는 문장을 만드는 데 필수적입니다.',
    examples: [
      { spanish: 'YO juego Valorant.', korean: '나는 발로란트를 합니다.', highlight: 'YO' },
      { spanish: 'TÚ eres mi compañero.', korean: '너는 내 팀원이야.', highlight: 'TÚ' },
      { spanish: 'ÉL es el enemigo.', korean: '그는 적입니다.', highlight: 'ÉL' },
      { spanish: 'NOSOTROS ganamos.', korean: '우리가 이겼어요.', highlight: 'NOSOTROS' },
    ],
    color: '#00FF88',
  },
];

const quizQuestions = [
  {
    question: '¿Cómo se dice "I am at site B"?',
    questionKorean: '"나는 B 지점에 있다"를 어떻게 말하나요?',
    options: [
      { text: 'Yo soy en el sitio B', correct: false },
      { text: 'Yo estoy en el sitio B', correct: true },
      { text: 'Yo tengo el sitio B', correct: false },
    ],
  },
  {
    question: '¿"EL" o "LA" agente?',
    questionKorean: '"EL" 아니면 "LA" agente?',
    options: [
      { text: 'EL agente', correct: true },
      { text: 'LA agente', correct: false },
      { text: 'LOS agente', correct: false },
    ],
  },
  {
    question: '¿Cómo conjugas TENER para "nosotros"?',
    questionKorean: '"nosotros"를 위한 TENER 변형은?',
    options: [
      { text: 'tenemos', correct: true },
      { text: 'tienen', correct: false },
      { text: 'tengo', correct: false },
    ],
  },
];

export function GrammarSection() {
  const [activeRule, setActiveRule] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const rule = grammarRules[activeRule];

  const handleQuizAnswer = (questionIndex: number, optionIndex: number) => {
    const newAnswers = [...quizAnswers];
    newAnswers[questionIndex] = optionIndex;
    setQuizAnswers(newAnswers);
  };

  return (
    <div className="min-h-screen p-8 bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="section-number">03</div>
            <h2 className="font-teko text-5xl text-[#ECE8E1] -mt-6 relative z-10">GRAMÁTICA TÁCTICA</h2>
            <p className="text-[#768079] mt-2">Las reglas gramaticales fundamentales para comunicarte en español</p>
            <p className="korean-text">스페인어로 소통하기 위한 기본 문법 규칙들</p>
          </div>
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-[#00D4FF]" />
            <span className="text-[#00D4FF] font-teko text-xl">25 min</span>
          </div>
        </div>

        {/* Grammar Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {grammarRules.map((r, i) => (
            <button
              key={i}
              onClick={() => { setActiveRule(i); setShowQuiz(false); }}
              className={`px-5 py-3 font-teko text-lg tracking-wide transition-all duration-200
                ${activeRule === i 
                  ? 'text-white' 
                  : 'bg-[#1A242D] text-[#768079] hover:text-[#ECE8E1]'}`}
              style={activeRule === i ? { backgroundColor: r.color } : {}}
            >
              {r.title}
            </button>
          ))}
        </div>

        {!showQuiz ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Rule Explanation */}
            <div className="card-valorant p-8 corner-accent">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: rule.color }} />
                <span className="font-teko text-xl tracking-wider" style={{ color: rule.color }}>{rule.title}</span>
              </div>

              <h3 className="font-teko text-3xl text-[#ECE8E1] mb-2">{rule.title}</h3>
              <p className="text-[#768079] text-sm mb-6">{rule.titleKorean}</p>

              <div className="p-4 bg-[#0F1923] rounded-lg border mb-6" style={{ borderColor: `${rule.color}30` }}>
                <p className="text-[#ECE8E1] text-lg leading-relaxed">{rule.explanation}</p>
                <p className="korean-text mt-2">{rule.explanationKorean}</p>
              </div>

              <button
                onClick={() => setShowQuiz(true)}
                className="btn-valorant flex items-center gap-2"
              >
                <span>PRACTICAR</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Examples */}
            <div className="space-y-4">
              {rule.examples.map((ex, i) => (
                <div key={i} className="card-valorant p-5 corner-accent slide-in" style={{ animationDelay: `${i * 100}ms` }}>
                  <p className="font-teko text-2xl text-[#ECE8E1] mb-1">
                    {ex.spanish.split(ex.highlight).map((part, j, arr) => (
                      <span key={j}>
                        {part}
                        {j < arr.length - 1 && (
                          <span style={{ color: rule.color }} className="font-bold">{ex.highlight}</span>
                        )}
                      </span>
                    ))}
                  </p>
                  <p className="text-[#768079] text-sm">{ex.korean}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <button
              onClick={() => { setShowQuiz(false); setQuizAnswers([]); setShowResults(false); }}
              className="text-[#768079] hover:text-[#ECE8E1] mb-6 flex items-center gap-2"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              <span className="font-teko">VOLVER A LA TEORÍA</span>
            </button>

            <h3 className="font-teko text-3xl text-[#ECE8E1] mb-8 text-center">
              EJERCICIOS DE {rule.title}
            </h3>

            {quizQuestions.map((q, qi) => (
              <div key={qi} className="card-valorant p-6 mb-6 corner-accent">
                <p className="text-[#ECE8E1] text-lg mb-1">{q.question}</p>
                <p className="korean-text mb-4">{q.questionKorean}</p>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const isSelected = quizAnswers[qi] === oi;
                    const showCorrect = showResults && opt.correct;
                    const showWrong = showResults && isSelected && !opt.correct;

                    return (
                      <button
                        key={oi}
                        onClick={() => !showResults && handleQuizAnswer(qi, oi)}
                        className={`w-full p-4 text-left rounded transition-all duration-200 flex items-center justify-between
                          ${showCorrect ? 'quiz-correct' : showWrong ? 'quiz-wrong' : 'quiz-option'}
                          ${isSelected && !showResults ? 'ring-2 ring-[#FF4655]' : ''}`}
                      >
                        <span className="font-teko text-lg">{opt.text}</span>
                        {showCorrect && <Check className="w-5 h-5 text-[#00FF88]" />}
                        {showWrong && <X className="w-5 h-5 text-[#FF4655]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {!showResults ? (
              <button
                onClick={() => setShowResults(true)}
                disabled={quizAnswers.length < quizQuestions.length}
                className={`w-full btn-valorant text-center ${quizAnswers.length < quizQuestions.length ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                VERIFICAR RESPUESTAS
              </button>
            ) : (
              <div className="text-center">
                <div className="text-4xl font-teko mb-4">
                  <span style={{ color: quizAnswers.filter((a, i) => quizQuestions[i].options[a]?.correct).length === quizQuestions.length ? '#00FF88' : '#FF4655' }}>
                    {quizAnswers.filter((a, i) => quizQuestions[i].options[a]?.correct).length} / {quizQuestions.length}
                  </span>
                </div>
                <button
                  onClick={() => { setQuizAnswers([]); setShowResults(false); }}
                  className="btn-valorant-outline"
                >
                  REINTENTAR
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
