import React from 'react';
import { CHARACTER_MAP, CharacterId, GameSettings, getCharacterPoints } from '@kallan/shared';
import { CharacterArt } from './CharacterArt';
import { Tilt3D } from './Tilt3D';

interface CharacterCardProps {
  characterId: CharacterId | null;
  playerName: string;
  score?: number;
  pointsDelta?: number;
  settings?: GameSettings;
  isMe?: boolean;
  isKing?: boolean;
  isTargetable?: boolean;
  isSelected?: boolean;
  wasGuessed?: boolean;
  onSelect?: () => void;
  compact?: boolean;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({
  characterId,
  playerName,
  score,
  pointsDelta,
  settings,
  isMe = false,
  isKing = false,
  isTargetable = false,
  isSelected = false,
  wasGuessed = false,
  onSelect,
  compact = false,
}) => {
  const charDef = characterId ? CHARACTER_MAP[characterId] : null;
  const pointValue = characterId ? getCharacterPoints(characterId, settings) : null;

  return (
    <Tilt3D
      asButton
      buttonDisabled={!isTargetable}
      disabled={false}
      intensity={isTargetable ? 14 : 9}
      glareOpacity={isTargetable ? 0.3 : 0.18}
      scaleOnHover={isTargetable ? 1.035 : 1.015}
      onClick={isTargetable ? onSelect : undefined}
      className={`liquid-glass-card rounded-3xl transition-all overflow-hidden ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      } ${
        isSelected
          ? '!border-amber-300 ring-2 ring-amber-400/80 shadow-[0_0_32px_rgba(251,191,36,0.3)]'
          : isKing
            ? '!border-amber-400/55 bg-gradient-to-b from-amber-500/15 to-transparent'
            : isTargetable
              ? 'hover:!border-amber-300/75 cursor-pointer'
              : 'cursor-default'
      }`}
    >
      {/* Top badges */}
      <div className="flex items-center justify-between gap-2 mb-2.5 min-h-[22px] z-pop-sm">
        <div className="flex items-center gap-1.5 flex-wrap">
          {isMe && (
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-indigo-500/35 text-indigo-100 border border-indigo-300/40">
              You
            </span>
          )}
          {isKing && (
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-amber-400/25 text-amber-200 border border-amber-300/50">
              King
            </span>
          )}
          {wasGuessed && (
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-rose-500/30 text-rose-100 border border-rose-300/50">
              Accused
            </span>
          )}
        </div>
        {typeof score === 'number' && (
          <span className="text-xs font-extrabold text-amber-300 tabular-nums drop-shadow">
            {score} pts
          </span>
        )}
      </div>

      {/* 3D Layered Portrait & Labels */}
      <div className="flex flex-col items-center text-center preserve-3d">
        <div className="z-pop-md drop-shadow-[0_14px_18px_rgba(0,0,0,0.65)]">
          <CharacterArt
            characterId={characterId ?? 'hidden'}
            className={compact ? 'w-16 h-16 mb-2' : 'w-20 h-20 sm:w-22 sm:h-22 mb-3'}
          />
        </div>

        <div className="z-pop-sm font-bold text-white text-sm sm:text-base truncate max-w-full">
          {playerName}
        </div>

        {charDef ? (
          <div className="z-pop-sm mt-1 space-y-0.5">
            <div
              className="text-xs font-extrabold uppercase tracking-wider"
              style={{ color: charDef.accentColor }}
            >
              {charDef.name}
            </div>
            <div className="text-[11px] text-slate-300 font-malayalam">
              {charDef.malayalamName}
            </div>
            {pointValue !== null && (
              <div className="text-[11px] text-amber-300/90 font-semibold">
                {pointValue} pts value
              </div>
            )}
          </div>
        ) : (
          <div className="z-pop-sm mt-1.5 text-xs font-medium text-slate-300/80">
            {isSelected ? (
              <span className="text-amber-300 font-bold">Selected Suspect</span>
            ) : isTargetable ? (
              <span className="text-indigo-200">Tap to suspect</span>
            ) : (
              'Folded Chit'
            )}
          </div>
        )}

        {typeof pointsDelta === 'number' && (
          <div
            className={`z-pop-md mt-2.5 px-3 py-0.5 rounded-full text-xs font-bold ${
              pointsDelta > 0
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                : 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
            }`}
          >
            {pointsDelta > 0 ? `+${pointsDelta} pts` : '0 pts'}
          </div>
        )}
      </div>
    </Tilt3D>
  );
};
