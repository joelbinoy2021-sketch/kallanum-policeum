import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  SlidersHorizontal,
  Zap,
  BookOpen,
} from 'lucide-react';
import { CORE_CHARACTERS } from '@kallan/shared';
import { CharacterArt } from '../components/CharacterArt';
import { Tilt3D } from '../components/Tilt3D';

interface LandingPageProps {
  onQuickPlaySolo: () => void;
  onCustomizeSolo: () => void;
  onPlayMultiplayer: () => void;
  onOpenRules: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onQuickPlaySolo,
  onCustomizeSolo,
  onPlayMultiplayer,
  onOpenRules,
}) => {
  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 min-h-[calc(100vh-5.5rem)] flex items-center py-10 sm:py-16">
      <div className="w-full grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Open Floating Hero Column directly over 3D particle canvas */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6 space-y-8"
        >
          <div className="space-y-2.5">
            <h1 className="font-display title-gold-gradient text-4xl sm:text-6xl lg:text-[3.85rem] font-extrabold tracking-tight leading-[1.04] drop-shadow-[0_10px_32px_rgba(245,158,11,0.28)]">
              KALLANUM
              <br />
              POLICE-UM
            </h1>
            <p className="font-malayalam text-2xl sm:text-3xl font-bold text-indigo-100/90 tracking-wide">
              കള്ളനും പോലീസും
            </p>
          </div>

          {/* Primary Action Buttons + Aligned Secondary Links */}
          <div className="space-y-4 max-w-lg">
            <div className="grid sm:grid-cols-2 gap-4">
              <button
                onClick={onQuickPlaySolo}
                className="btn-3d-gold flex items-center justify-center gap-2.5 px-7 py-4.5 rounded-2xl text-slate-950 font-extrabold text-base sm:text-lg"
              >
                <Zap className="w-5 h-5 fill-current" />
                <span>Quick Play Solo</span>
              </button>

              <button
                onClick={onPlayMultiplayer}
                className="btn-3d-indigo flex items-center justify-center gap-2.5 px-7 py-4.5 rounded-2xl text-white font-bold text-base sm:text-lg"
              >
                <Users className="w-5 h-5" />
                <span>Play with Friends</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <button
                onClick={onCustomizeSolo}
                className="liquid-glass-pill flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-slate-200 hover:text-amber-200 hover:bg-white/15 transition"
              >
                <SlidersHorizontal className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Customize Solo Match</span>
              </button>

              <button
                onClick={onOpenRules}
                className="liquid-glass-pill flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-slate-200 hover:text-white hover:bg-white/15 transition"
              >
                <BookOpen className="w-4 h-4 text-indigo-300 shrink-0" />
                <span>Rules &amp; Scoring</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* 6 Sleek Rectangular Liquid Glass Character Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 preserve-3d">
          {CORE_CHARACTERS.map((char, idx) => (
            <motion.div
              key={char.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * idx, duration: 0.4 }}
            >
              <Tilt3D
                intensity={14}
                glareOpacity={0.32}
                scaleOnHover={1.035}
                className="liquid-glass-card rounded-2xl px-4 py-3.5 flex items-center gap-3.5 preserve-3d"
              >
                <div className="z-pop-md shrink-0 drop-shadow-[0_10px_14px_rgba(0,0,0,0.6)]">
                  <CharacterArt characterId={char.id} className="w-15 h-15" />
                </div>
                <div className="z-pop-sm min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white text-base truncate">
                      {char.name}
                    </span>
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-300/35 text-[11px] font-extrabold text-amber-200 tabular-nums">
                      {char.defaultPoints} pts
                    </span>
                  </div>
                  <div className="font-malayalam text-xs text-slate-300/85 mt-0.5 truncate">
                    {char.malayalamName}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mt-0.5">
                    {char.subtitle}
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
