/// <reference types="react" />
/** @jsxRuntime classic */
/** @jsx React.createElement */
import React, { useState } from 'react';
import { Trophy, Star, RotateCcw, Award, Zap, Target, Medal } from 'lucide-react';

interface QuizQuestion {
  question: string;
  questionKorean: string;
  options: { text: string; korean: string; correct: boolean }[];
  category: string;
}

const questions: QuizQuestion[] = [
  {
    question: '¿Cómo se dice "The agent" en español?',
    questionKorean: '"The agent"를 스페인어로 어떻게 하나요?',
    category: 'Vocabulario',
    options: [
      { text: 'La agente', korean: '', correct: false },
      { text: 'El agente', korean: '그 요원', correct: true },
      { text: 'Un agente', korean: '', correct: false },
    ],
  },
  {
    question: '¿Cuál es la conjugación correcta de DISPARAR para "yo"?',
    questionKorean: '"나"를 위한 DISPARAR의 올바른 변형은?',
    category: 'Verbos',
    options: [
      { text: 'disparas', korean: '', correct: false },
      { text: 'disparamos', korean: '', correct: false },
      { text: 'disparo', korean: '나는 쏜다', correct: true },
    ],
  },
  {
    question: 'Completa: "Yo _____ en el sitio A" (ubicación)',
    questionKorean: '"나는 A 지점에 있다" - 빈칸을 채우세요',
    category: 'Gramática',
    options: [
      { text: 'soy', korean: '나는 ~이다', correct: false },
      { text: 'estoy', korean: '나는 ~에 있다', correct: true },
      { text: 'tengo', korean: '나는 ~를 가지고 있다', correct: false },
    ],
  },
  {
    question: '¿Cómo pides un arma a tu compañero?',
    questionKorean: '팀원에게 무기를 어떻게 요청하나요?',
    category: 'Diálogos',
    options: [
      { text: '¿Tú eres un arma?', korean: '', correct: false },
      { text: 'Dame un arma, por favor.', korean: '무기 하나 주세요.', correct: true },
      { text: 'Yo soy arma.', korean: '', correct: false },
    ],
  },
  {
    question: '¿Cómo reportas "¡Enemigo a la derecha!"?',
    questionKorean: '"적이 오른쪽에 있다!"를 어떻게 신고하나요?',
    category: 'Vocabulario',
    options: [
      { text: '¡Enemigo a la izquierda!', korean: '적이 왼쪽에 있다!', correct: false },
      { text: '¡Enemigo a la derecha!', korean: '적이 오른쪽에 있다!', correct: true },
      { text: '¡Enemigo en medio!', korean: '적이 중앙에 있다!', correct: false },
    ],
  },
  {
    question: 'Conjuga CORRER para "nosotros":',
    questionKorean: '"우리"를 위한 CORRER(뛰다)의 변형:',
    category: 'Verbos',
    options: [
      { text: 'corren', korean: '', correct: false },
      { text: 'corremos', korean: '우리는 뛴다', correct: true },
      { text: 'corro', korean: '', correct: false },
    ],
  },
  {
    question: '"LA" se usa con sustantivos:',
    questionKorean: '"LA"는 ~ 명사와 사용됩니다:',
    category: 'Gramática',
    options: [
      { text: 'Masculinos', korean: '남성', correct: false },
      { text: 'Femeninos', korean: '여성', correct: true },
      { text: 'Plurales', korean: '복수', correct: false },
    ],
  },
  {
    question: '¿Qué dices cuando ganas la ronda?',
    questionKorean: '라운드를 이겼을 때 뭐라고 하나요?',
    category: 'Diálogos',
    options: [
      { text: '¡Buen trabajo, equipo!', korean: '팀 수고했어!', correct: true },
      { text: '¡Perdimos!', korean: '졌다!', correct: false },
      { text: 'No tengo dinero.', korean: '돈 없어.', correct: false },
    ],
  },
  {
    question: '¿Cómo se dice "We need help"?',
    questionKorean: '"도움이 필요해요"를 스페인어로?',
    category: 'Diálogos',
    options: [
      { text: 'Yo necesito ayuda.', korean: '나는 도움이 필요해.', correct: false },
      { text: 'Necesitamos ayuda.', korean: '우리는 도움이 필요해.', correct: true },
      { text: 'Tú necesitas ayuda.', korean: '너는 도움이 필요해.', correct: false },
    ],
  },
  {
    question: 'Elige el pronombre correcto: "_____ soy un jugador."',
    questionKorean: '올바른 대명사를 고르세요:',
    category: 'Gramática',
    options: [
      { text: 'Tú', korean: '너는', correct: false },
      { text: 'Yo', korean: '나는', correct: true },
      { text: 'Él', korean: '그는', correct: false },
    ],
  },
];

const getRank = (score: number) => {
  if (score === 10) return { label: 'RADIANTE', labelKr: '레디언트', color: '#FF4655', icon: Award };
  if (score >= 8) return { label: 'INMORTAL', labelKr: '불멸', color: '#FFD700', icon: Medal };
  if (score >= 6) return { label: 'DIAMANTE', labelKr: '다이아몬드', color: '#00D4FF', icon: Star };
  if (score >= 4) return { label: 'PLATINO', labelKr: '플래티넘', color: '#00FF88', icon: Target };
  return { label: 'BRONCE', labelKr: '브론즈', color: '#CD7F32', icon: Zap };
};

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleAnswer = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const score = answers.filter((ans, i) => questions[i].options[ans].correct).length;
  const rank = getRank(score);
  const RankIcon = rank.icon;

  const reset = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setSelectedOption(null);
  };

  if (showResult){
    return (
      <div className="min-h-screen p-8 bg-grid-pattern">
        <div className="max-w-4xl mx-auto text-center py-12">
          <div className="mb-8 relative inline-block">
            <div className="w-40 h-40 mx-auto rounded-full flex items-center justify-center border-4"
              style={{ borderColor: rank.color, boxShadow: `0 0 40px ${rank.color}40` }}>
              <RankIcon className="w-20 h-20" style={{ color: rank.color }} />
            </div>
          </div>

          <h2 className="font-teko text-6xl text-[#ECE8E1] mb-2">¡EVALUACIÓN COMPLETADA!</h2>
          <p className="korean-text text-xl mb-8">평가 완료!</p>

          <div className="card-valorant p-8 corner-accent max-w-lg mx-auto mb-8">
            <p className="text-[#768079] mb-2">TU RANGO / 너의 등급</p>
            <h3 className="font-teko text-7xl mb-1" style={{ color: rank.color }}>{rank.label}</h3>
            <p className="text-[#768079] text-lg">{rank.labelKr}</p>

            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="text-center">
                <p className="font-teko text-5xl text-[#ECE8E1]">{score}</p>
                <p className="text-[#768079] text-sm">Correctas</p>
              </div>
              <p className="text-[#768079] text-3xl">/</p>
              <div className="text-center">
                <p className="font-teko text-5xl text-[#768079]">{questions.length}</p>
                <p className="text-[#768079] text-sm">Total</p>
              </div>
            </div>

            <div className="mt-6 w-full h-4 bg-[#1A242D] rounded-full overflow-hidden">
              <div className="h-full transition-all duration-1000" 
                style={{ width: `${(score / questions.length) * 100}%`, backgroundColor: rank.color }} />
            </div>

            <p className="mt-6 text-[#ECE8E1]">
              {score === 10 ? '¡Perfecto! Dominas el español táctico.' :
               score >= 8 ? '¡Excelente! Casi perfecto.' :
               score >= 6 ? '¡Buen trabajo! Sigue practicando.' :
               score >= 4 ? 'Necesitas más entrenamiento.' :
               'No te rindas, agente. ¡Sigue practicando!'}
            </p>
          </div>

          <button onClick={reset} className="btn-valorant flex items-center gap-2 mx-auto">
            <RotateCcw className="w-5 h-5" />
            <span>REPETIR EVALUACIÓN</span>
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen p-8 bg-grid-pattern">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="section-number">06</div>
            <h2 className="font-teko text-5xl text-[#ECE8E1] -mt-6 relative z-10">EVALUACIÓN FINAL</h2>
            <p className="text-[#768079] mt-2">Demuestra todo lo que has aprendido en esta misión</p>
            <p className="korean-text">이 미션에서 배운 모든 것을 보여주세요</p>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#FFD700]" />
            <span className="text-[#FFD700] font-teko text-xl">15 min</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="font-teko text-lg text-[#768079]">PROGRESO</span>
            <span className="font-teko text-lg text-[#FF4655]">{currentQuestion + 1}/{questions.length}</span>
          </div>
          <div className="h-3 bg-[#1A242D] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#FF4655] to-[#FFD700] transition-all duration-500" 
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} />
          </div>
        </div>

        {/* Category Badge */}
        <div className="flex items-center gap-2 mb-6">
          <span className="tag-valorant">{question.category.toUpperCase()}</span>
          <span className="text-[#768079] text-sm">Pregunta {currentQuestion + 1} de {questions.length}</span>
        </div>

        {/* Question */}
        <div className="card-valorant p-8 corner-accent mb-8">
          <h3 className="font-teko text-3xl text-[#ECE8E1] mb-2">{question.question}</h3>
          <p className="text-[#00D4FF] text-lg">{question.questionKorean}</p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((opt, i) => {
            const isSelected = selectedOption === i;
            const isCorrect = opt.correct;
            const showCorrect = selectedOption !== null && isCorrect;
            const showWrong = selectedOption !== null && isSelected && !isCorrect;

            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={selectedOption !== null}
                className={`w-full p-6 text-left rounded-lg border-2 transition-all duration-300
                  ${showCorrect ? 'border-[#00FF88] bg-[rgba(0,255,136,0.1)]' : 
                    showWrong ? 'border-[#FF4655] bg-[rgba(255,70,85,0.1)]' : 
                    isSelected ? 'border-[#FF4655]' : 
                    'border-[rgba(255,70,85,0.15)] bg-[#1A242D] hover:border-[#FF4655]/50 hover:bg-[#1e2d3a]'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-teko text-xl
                    ${showCorrect ? 'bg-[#00FF88] text-[#0F1923]' : 
                      showWrong ? 'bg-[#FF4655] text-white' : 
                      isSelected ? 'bg-[#FF4655] text-white' : 
                      'bg-[#0F1923] text-[#768079]'}`}>
                    {showCorrect ? <Award className="w-5 h-5" /> : 
                     showWrong ? <Star className="w-5 h-5" /> : 
                     String.fromCharCode(65 + i)}
                  </div>
                  <div>
                    <p className="font-teko text-2xl text-[#ECE8E1]">{opt.text}</p>
                    {opt.korean && <p className="text-[#00D4FF] text-sm">{opt.korean}</p>}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Question Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {questions.map((_, i) => (
            <div 
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300
                ${i === currentQuestion ? 'bg-[#FF4655] scale-125' : 
                  i < currentQuestion ? 'bg-[#00FF88]' : 'bg-[#1A242D]'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
