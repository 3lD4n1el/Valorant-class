import React, { useState } from 'react';
import { Volume2, Users, Crosshair, Map, Shield, Star } from 'lucide-react';

interface VocabItem {
  spanish: string;
  korean: string;
  english: string;
  category: string;
}

const agentVocab: VocabItem[] = [
  { spanish: 'El agente', korean: '요원', english: 'Agent', category: 'role' },
  { spanish: 'El duelista', korean: '결투가', english: 'Duelist', category: 'role' },
  { spanish: 'El controlador', korean: '컨트롤러', english: 'Controller', category: 'role' },
  { spanish: 'El centinela', korean: '감시자', english: 'Sentinel', category: 'role' },
  { spanish: 'El iniciador', korean: '척후대', english: 'Initiator', category: 'role' },
  { spanish: 'La habilidad', korean: '스킬', english: 'Ability', category: 'skill' },
  { spanish: 'La ultimate', korean: '궁극기', english: 'Ultimate', category: 'skill' },
  { spanish: 'El escudo', korean: '방패', english: 'Shield', category: 'skill' },
];

const weaponVocab: VocabItem[] = [
  { spanish: 'El arma', korean: '무기', english: 'Weapon', category: 'weapon' },
  { spanish: 'La pistola', korean: '권총', english: 'Pistol', category: 'weapon' },
  { spanish: 'El rifle', korean: '소총', english: 'Rifle', category: 'weapon' },
  { spanish: 'El francotirador', korean: '저격총', english: 'Sniper', category: 'weapon' },
  { spanish: 'El cuchillo', korean: '칼', english: 'Knife', category: 'weapon' },
  { spanish: 'La granada', korean: '수류탄', english: 'Grenade', category: 'weapon' },
  { spanish: 'La mira', korean: '조준경', english: 'Scope', category: 'weapon' },
  { spanish: 'El disparo', korean: '총격', english: 'Shot', category: 'weapon' },
];

const mapVocab: VocabItem[] = [
  { spanish: 'El mapa', korean: '맵', english: 'Map', category: 'map' },
  { spanish: 'El sitio A', korean: 'A 지점', english: 'Site A', category: 'map' },
  { spanish: 'El sitio B', korean: 'B 지점', english: 'Site B', category: 'map' },
  { spanish: 'El spawn', korean: '스폰', english: 'Spawn', category: 'map' },
  { spanish: 'La base', korean: '기지', english: 'Base', category: 'map' },
  { spanish: 'El medio', korean: '중앙', english: 'Mid', category: 'map' },
  { spanish: 'La esquina', korean: '모서리', english: 'Corner', category: 'map' },
  { spanish: 'La puerta', korean: '문', english: 'Door', category: 'map' },
];

const gameVocab: VocabItem[] = [
  { spanish: 'La ronda', korean: '라운드', english: 'Round', category: 'game' },
  { spanish: 'El equipo', korean: '팀', english: 'Team', category: 'game' },
  { spanish: 'El enemigo', korean: '적', english: 'Enemy', category: 'game' },
  { spanish: 'La victoria', korean: '승리', english: 'Victory', category: 'game' },
  { spanish: 'La derrota', korean: '패배', english: 'Defeat', category: 'game' },
  { spanish: 'El marcador', korean: '점수판', english: 'Scoreboard', category: 'game' },
  { spanish: 'La economía', korean: '경제', english: 'Economy', category: 'game' },
  { spanish: 'La compra', korean: '구매', english: 'Buy', category: 'game' },
];

type Category = 'agents' | 'weapons' | 'maps' | 'game';

const categories: { id: Category; label: string; icon: typeof Users; data: VocabItem[]; image: string }[] = [
  { id: 'agents', label: 'AGENTES & ROLES', icon: Users, data: agentVocab, image: '/agents.png' },
  { id: 'weapons', label: 'ARMAS', icon: Crosshair, data: weaponVocab, image: '/weapons.png' },
  { id: 'maps', label: 'MAPAS & ZONAS', icon: Map, data: mapVocab, image: '/maps.jpg' },
  { id: 'game', label: 'TÉRMINOS DEL JUEGO', icon: Shield, data: gameVocab, image: '/abilities.png' },
];

export function VocabularySection() {
  const [activeCategory, setActiveCategory] = useState<Category>('agents');
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const currentCategory = categories.find(c => c.id === activeCategory)!;
  const Icon = currentCategory.icon;

  return (
    <div className="min-h-screen p-8 bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="section-number">01</div>
            <h2 className="font-teko text-5xl text-[#ECE8E1] -mt-6 relative z-10">VOCABULARIO TÁCTICO</h2>
            <p className="text-[#768079] mt-2">Palabras esenciales para sobrevivir en el campo de batalla</p>
            <p className="korean-text">전장에서 살아남기 위한 필수 단어들</p>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-[#FFD700]" />
            <span className="text-[#FFD700] font-teko text-xl">25 min</span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {categories.map(cat => {
            const CatIcon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setFlippedCard(null); }}
                className={`flex items-center gap-2 px-5 py-3 font-teko text-lg tracking-wide transition-all duration-200
                  ${activeCategory === cat.id 
                    ? 'bg-[#FF4655] text-white' 
                    : 'bg-[#1A242D] text-[#768079] hover:text-[#ECE8E1] hover:bg-[#1e2d3a]'}`}
                style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 75%, 92% 100%, 0 100%, 0 25%)' }}
              >
                <CatIcon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FF4655] to-[#00D4FF] rounded-lg opacity-20 group-hover:opacity-40 transition-opacity blur-sm" />
            <img 
              src={currentCategory.image} 
              alt={currentCategory.label}
              className="relative w-full h-80 object-contain bg-[#1A242D]/80 rounded-lg p-4"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <Icon className="w-5 h-5 text-[#FF4655]" />
              <span className="font-teko text-xl text-[#ECE8E1]">{currentCategory.label}</span>
            </div>
          </div>

          {/* Vocabulary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentCategory.data.map((item, i) => (
              <div
                key={i}
                onClick={() => setFlippedCard(flippedCard === i ? null : i)}
                className={`card-valorant p-4 cursor-pointer transition-all duration-300 corner-accent
                  ${flippedCard === i ? 'ring-2 ring-[#FF4655]' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-teko text-xl text-[#ECE8E1] flex items-center gap-2">
                      {item.spanish}
                      <Volume2 className="w-4 h-4 text-[#FF4655] opacity-50 hover:opacity-100 cursor-pointer" />
                    </p>
                    <p className="text-[#768079] text-sm mt-1">{item.english}</p>
                  </div>
                  <span className="text-[#00D4FF] text-sm font-medium bg-[rgba(0,212,255,0.1)] px-2 py-1 rounded">
                    {item.korean}
                  </span>
                </div>
                {flippedCard === i && (
                  <div className="mt-3 pt-3 border-t border-[rgba(255,70,85,0.2)] slide-in">
                    <p className="text-[#ECE8E1]/70 text-sm italic">
                      "Necesito un {item.spanish.toLowerCase()} bueno"
                    </p>
                    <p className="korean-text text-xs mt-1">
                      "좋은 {item.korean}가 필요해요"
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tip */}
        <div className="mt-8 p-6 bg-gradient-to-r from-[rgba(255,70,85,0.1)] to-transparent border-l-4 border-[#FF4655] rounded-r-lg">
          <h4 className="font-teko text-2xl text-[#FF4655] mb-2">TIP TÁCTICO</h4>
          <p className="text-[#ECE8E1]">
            En español, todos los sustantivos tienen género: <span className="text-[#00D4FF] font-bold">masculino (el)</span> o{' '}
            <span className="text-[#FFD700] font-bold">femenino (la)</span>. Por ejemplo: <strong>el</strong> agente, <strong>la</strong> habilidad.
          </p>
          <p className="korean-text mt-2">
            스페인어에서는 모든 명사가 남성(el) 또는 여성(la)을 가집니다.
          </p>
        </div>
      </div>
    </div>
  );
}
