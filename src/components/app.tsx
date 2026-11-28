'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  Plus,
  LayoutDashboard,
  Receipt,
  Target,
  ChefHat,
  CalendarDays,
  Sparkles,
  Search,
  Trash2,
  Pencil,
  Send,
  Utensils,
  Package,
  ShieldCheck,
  Clock3,
  X,
  Check,
  ChevronRight,
  ShoppingBasket,
  Lightbulb,
  Skull,
  Flame,
  AlertTriangle,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  CloudLightning,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import {
  AppData,
  Transaction,
  seedData,
  Ingredient,
  CalendarEvent,
  RecurringPayment,
  RecurringFrequency,
  RecurringDurationType,
  HorrorIntensity,
  CookedMealRecord,
  MealPreferences,
  formatLocalDateKey,
  getTodayKey,
} from '@/lib/types';
import {
  balance,
  money,
  totals,
  suggestCategory,
  categories,
  getRecurringOccurrencesInMonth,
  getNextOccurrenceDate,
  getUpcomingPaymentTotals,
  isRecurringCompleted,
  parseIsoDate,
} from '@/lib/finance';
import {
  evaluateMeals,
  deductIngredientQuantity,
} from '@/lib/meals';
import { horrorSound } from '@/lib/sound';

type Page = 'Overview' | 'Transactions' | 'Savings' | 'Kitchen' | 'Calendar' | 'AI Assistant';

const nav: { name: Page; icon: any; tag?: string }[] = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Transactions', icon: Receipt },
  { name: 'Savings', icon: Target },
  { name: 'Kitchen', icon: ChefHat },
  { name: 'Calendar', icon: CalendarDays },
  { name: 'AI Assistant', icon: Sparkles, tag: 'V2' },
];

const STORAGE_KEY_V2 = 'pennywise-data-v2';
const STORAGE_KEY_V1 = 'pennywise-data-v1';

function RedBalloonMotif({
  className = '',
  size = 34,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 64 96"
      className={`horror-balloon pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="crimsonBalloon" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="45%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#4c0519" />
        </radialGradient>
      </defs>
      <ellipse
        cx="32"
        cy="30"
        rx="22"
        ry="26"
        fill="url(#crimsonBalloon)"
        stroke="rgba(255,228,230,0.28)"
        strokeWidth="1.5"
      />
      <ellipse
        cx="23"
        cy="20"
        rx="5"
        ry="9"
        transform="rotate(-24 23 20)"
        fill="rgba(255,255,255,0.28)"
      />
      <polygon points="29,56 35,56 32,61" fill="#9f1239" />
      <path
        d="M32 61 C26 70, 38 78, 30 92"
        fill="none"
        stroke="rgba(244,241,245,0.45)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CornerCobweb({ className = '' }: { className?: string }) {
  return (
    <svg
      width="135"
      height="135"
      viewBox="0 0 135 135"
      className={`horror-web pointer-events-none select-none opacity-55 ${className}`}
      aria-hidden="true"
    >
      <g stroke="rgba(244,241,245,0.22)" strokeWidth="1.1" fill="none">
        <path d="M0 0 L135 0 M0 0 L118 52 M0 0 L82 104 M0 0 L34 128 M0 0 L0 135" />
        <path d="M32 0 Q28 28 0 32" />
        <path d="M64 0 Q56 56 0 64" />
        <path d="M96 0 Q84 84 0 96" />
        <path d="M126 0 Q110 110 0 126" />
      </g>
    </svg>
  );
}

function HangingSpider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`horror-hanging-spider animate-spider-sway pointer-events-none select-none flex flex-col items-center ${className}`}
      aria-hidden="true"
    >
      {/* Silk thread descending from corner spiderweb */}
      <div className="h-24 w-[1.5px] bg-gradient-to-b from-rose-200/45 via-rose-300/60 to-rose-400/80 shadow-[0_0_6px_rgba(244,63,94,0.5)]" />
      {/* Detailed creepy spider */}
      <svg width="38" height="42" viewBox="0 0 44 48" fill="none" className="-mt-1 drop-shadow-[0_6px_10px_rgba(225,29,72,0.55)]">
        {/* 8 jointed spider legs */}
        <g stroke="#fda4af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 22 L9 14 L4 21" />
          <path d="M17 25 L6 23 L2 31" />
          <path d="M18 28 L7 32 L4 40" />
          <path d="M19 31 L11 39 L9 46" />
          <path d="M26 22 L35 14 L40 21" />
          <path d="M27 25 L38 23 L42 31" />
          <path d="M26 28 L37 32 L40 40" />
          <path d="M25 31 L33 39 L35 46" />
        </g>
        {/* Abdomen & Cephalothorax */}
        <ellipse cx="22" cy="18" rx="6.5" ry="8" fill="#14060a" stroke="#e11d48" strokeWidth="1.4" />
        {/* Crimson hourglass mark on abdomen */}
        <polygon points="20,15 24,15 22,18 24,21 20,21 22,18" fill="#f43f5e" />
        <circle cx="22" cy="29" r="4.5" fill="#0c0406" stroke="#fb7185" strokeWidth="1.2" />
        {/* Glowing crimson eyes */}
        <circle cx="20.4" cy="31.5" r="1.1" fill="#ff1e56" />
        <circle cx="23.6" cy="31.5" r="1.1" fill="#ff1e56" />
      </svg>
    </div>
  );
}

const BLOOD_DROPS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  leftPct: 4 + ((i * 6.1) % 92),
  durationSec: 3.8 + (i % 5) * 0.85,
  delaySec: (i * 0.43) % 4.5,
  size: i % 3 === 0 ? 11 : i % 2 === 0 ? 8 : 6,
}));

function ContinuousBloodRain() {
  return (
    <div
      className="horror-blood-rain pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {BLOOD_DROPS.map((drop) => (
        <svg
          key={drop.id}
          width={drop.size}
          height={drop.size * 1.65}
          viewBox="0 0 16 26"
          style={
            {
              left: `${drop.leftPct}%`,
              top: '-24px',
              '--drop-dur': `${drop.durationSec}s`,
              animationDelay: `${drop.delaySec}s`,
            } as React.CSSProperties
          }
          className="animate-blood-drop fixed opacity-75"
        >
          <path
            d="M8 1 C8 1, 15 11, 15 17 C15 21.5, 11.8 25, 8 25 C4.2 25, 1 21.5, 1 17 C1 11, 8 1, 8 1 Z"
            fill="url(#bloodDropGrad)"
          />
          <defs>
            <linearGradient id="bloodDropGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9f1239" stopOpacity="0.65" />
              <stop offset="65%" stopColor="#dc2626" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.98" />
            </linearGradient>
          </defs>
        </svg>
      ))}
    </div>
  );
}

type ClickWeb = {
  id: string;
  x: number;
  y: number;
  size: number;
  rotation: number;
};

function GlowingClickWeb({ web }: { web: ClickWeb }) {
  return (
    <div
      style={{
        left: `${web.x}px`,
        top: `${web.y}px`,
        width: `${web.size}px`,
        height: `${web.size}px`,
      }}
      className="animate-web-burst pointer-events-none fixed z-50 select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 140 140"
        className="h-full w-full"
        style={{ transform: `rotate(${web.rotation}deg)` }}
      >
        <g stroke="#fb7185" strokeWidth="1.4" fill="none">
          {/* Radial spokes */}
          <line x1="70" y1="70" x2="70" y2="4" />
          <line x1="70" y1="70" x2="118" y2="22" />
          <line x1="70" y1="70" x2="136" y2="70" />
          <line x1="70" y1="70" x2="118" y2="118" />
          <line x1="70" y1="70" x2="70" y2="136" />
          <line x1="70" y1="70" x2="22" y2="118" />
          <line x1="70" y1="70" x2="4" y2="70" />
          <line x1="70" y1="70" x2="22" y2="22" />
          {/* Concentric scalloped web rings */}
          <path d="M70 50 Q82 54 84 56 Q88 68 90 70 Q86 82 84 84 Q72 88 70 90 Q58 86 56 84 Q52 72 50 70 Q54 58 56 56 Q68 52 70 50 Z" />
          <path d="M70 30 Q92 38 98 42 Q106 64 110 70 Q102 92 98 98 Q76 106 70 110 Q48 102 42 98 Q34 76 30 70 Q38 48 42 42 Q64 34 70 30 Z" />
          <path d="M70 10 Q104 22 112 28 Q124 62 130 70 Q118 104 112 112 Q78 124 70 130 Q36 118 28 112 Q16 78 10 70 Q22 36 28 28 Q62 16 70 10 Z" />
        </g>
        <circle cx="70" cy="70" r="3" fill="#fff1f2" />
      </svg>
    </div>
  );
}

const CARNIVAL_WHISPERS = [
  '“Every rupee floats down here… guard your SIP before midnight.”',
  '“Beware the phantom swipe—track every coin in the dark.”',
  '“The pantry spirits favor those who cook what they already hold.”',
  '“Red balloons rise, but your emergency reserve stays anchored.”',
  '“A quiet budget today keeps the midnight collector away.”',
];

function BottomStormCloudsAndCarnival({ lightningActive }: { lightningActive: boolean }) {
  return (
    <div
      className="horror-bottom-clouds pointer-events-none fixed inset-x-0 bottom-0 z-10 h-44 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Distant storm lightning glow behind the clouds */}
      {lightningActive && (
        <div
          className="animate-lightning-flash absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 62% 72%, rgba(251, 113, 133, 0.34), rgba(159, 18, 57, 0.14) 45%, transparent 75%)',
          }}
        />
      )}

      {/* Gothic Haunted Carnival Skyline Silhouette (Ferris Wheel, Big Top Tent & Twisted Trees) */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-36 w-full opacity-55"
      >
        {/* Distant hills */}
        <path
          d="M0 165 Q240 128 490 155 T980 142 T1440 158 L1440 200 L0 200 Z"
          fill="#090407"
        />
        {/* Haunted Big Top Circus Tent */}
        <g fill="#0c0508" stroke="rgba(225,29,72,0.22)" strokeWidth="1">
          <path d="M230 165 L310 92 L390 165 Z" />
          <path d="M265 165 L310 92 L355 165 Z" fill="#14070c" />
          <line x1="310" y1="74" x2="310" y2="92" stroke="#f43f5e" strokeWidth="1.5" />
          <polygon points="310,74 326,79 310,84" fill="#e11d48" />
        </g>

        {/* Creepy Rotating Ferris Wheel Silhouette */}
        <g transform="translate(1140, 108)" stroke="rgba(244, 63, 94, 0.25)" fill="none">
          <line x1="0" y1="0" x2="-26" y2="68" strokeWidth="2.2" />
          <line x1="0" y1="0" x2="26" y2="68" strokeWidth="2.2" />
          <g className="animate-ferris-spin">
            <circle cx="0" cy="0" r="46" strokeWidth="1.6" />
            <circle cx="0" cy="0" r="24" strokeWidth="1" />
            <line x1="-46" y1="0" x2="46" y2="0" strokeWidth="1" />
            <line x1="0" y1="-46" x2="0" y2="46" strokeWidth="1" />
            <line x1="-32" y1="-32" x2="32" y2="32" strokeWidth="1" />
            <line x1="-32" y1="32" x2="32" y2="-32" strokeWidth="1" />
            {[
              [46, 0],
              [-46, 0],
              [0, 46],
              [0, -46],
              [32, 32],
              [-32, -32],
              [32, -32],
              [-32, 32],
            ].map(([gx, gy], idx) => (
              <rect
                key={idx}
                x={gx - 3}
                y={gy - 3}
                width="6"
                height="6"
                rx="1"
                fill="#e11d48"
                fillOpacity="0.45"
              />
            ))}
          </g>
        </g>

        {/* Twisted bare trees */}
        <path
          d="M95 175 L95 130 L76 112 M95 138 L114 118 M95 124 L88 104 M1340 175 L1340 126 L1322 108 M1340 136 L1358 115"
          stroke="#0b0508"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* Back billowing dark crimson-charcoal storm cloud bank */}
      <svg
        viewBox="0 0 1600 180"
        preserveAspectRatio="none"
        className="animate-cloud-left absolute -bottom-2 -left-16 h-32 w-[112%] opacity-80"
      >
        <defs>
          <linearGradient id="stormCloudBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#260911" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#12070b" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#050406" stopOpacity="0.98" />
          </linearGradient>
        </defs>
        <path
          d="M0 180 L0 115 Q70 72 150 96 Q230 52 330 88 Q430 44 540 84 Q650 54 760 92 Q880 42 1000 86 Q1120 48 1240 90 Q1360 55 1470 88 Q1540 70 1600 98 L1600 180 Z"
          fill="url(#stormCloudBack)"
        />
      </svg>

      {/* Front rolling midnight mist & low-lying fog clouds */}
      <svg
        viewBox="0 0 1600 160"
        preserveAspectRatio="none"
        className="animate-cloud-right absolute -bottom-2 -left-12 h-24 w-[110%] opacity-90"
      >
        <defs>
          <linearGradient id="stormCloudFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4c0519" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#0d070a" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#040305" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0 160 L0 98 Q95 62 195 92 Q310 48 430 88 Q560 56 680 94 Q810 45 940 88 Q1070 55 1200 92 Q1330 50 1460 88 Q1540 68 1600 94 L1600 160 Z"
          fill="url(#stormCloudFront)"
        />
      </svg>
    </div>
  );
}

function BloodDrips({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 24"
      preserveAspectRatio="none"
      className={`horror-drip pointer-events-none select-none w-full h-4 opacity-70 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 0 H240 V3 C220 3 215 14 210 14 C205 14 202 3 182 3 C164 3 160 20 154 20 C148 20 145 3 122 3 C102 3 98 15 92 15 C86 15 84 3 62 3 C42 3 38 22 32 22 C26 22 23 3 0 3 Z"
        fill="rgba(190, 18, 60, 0.52)"
      />
    </svg>
  );
}

function HauntedEyes({ className = '' }: { className?: string }) {
  return (
    <div
      className={`horror-eyes animate-eyes-blink pointer-events-none select-none flex items-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-2.5 w-4 rounded-full bg-rose-500 shadow-[0_0_14px_#f43f5e,0_0_26px_#e11d48] -rotate-12" />
      <span className="h-2.5 w-4 rounded-full bg-rose-500 shadow-[0_0_14px_#f43f5e,0_0_26px_#e11d48] rotate-12" />
    </div>
  );
}

type SwarmBat = {
  id: string;
  startX: number; // vw
  swayX: number; // px
  endX: number; // px
  scale: number;
  durationMs: number;
  delayMs: number;
};

function SpookySwarmBat({ bat }: { bat: SwarmBat }) {
  return (
    <div
      style={
        {
          '--start-x': `${bat.startX}vw`,
          '--sway-x': `${bat.swayX}px`,
          '--end-x': `${bat.endX}px`,
          '--bat-scale': bat.scale,
          '--bat-dur': `${bat.durationMs}ms`,
          animationDelay: `${bat.delayMs}ms`,
        } as React.CSSProperties
      }
      className="animate-bat-rise pointer-events-none fixed left-0 top-0 z-50 drop-shadow-[0_10px_14px_rgba(225,29,72,0.55)]"
      aria-hidden="true"
    >
      <svg width="96" height="52" viewBox="0 0 100 54" fill="none">
        {/* Left jagged leathery wing */}
        <g className="bat-wing-left">
          <path
            d="M48 25 C39 10, 22 4, 3 12 C11 16, 14 22, 11 29 C18 25, 24 26, 27 33 C33 28, 39 29, 44 35 Z"
            fill="#14060a"
            stroke="#e11d48"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M46 25 C34 15, 22 14, 12 27 M45 27 C36 20, 29 22, 26 32"
            stroke="#9f1239"
            strokeWidth="1"
          />
        </g>
        {/* Right jagged leathery wing */}
        <g className="bat-wing-right">
          <path
            d="M52 25 C61 10, 78 4, 97 12 C89 16, 86 22, 89 29 C82 25, 76 26, 73 33 C67 28, 61 29, 56 35 Z"
            fill="#14060a"
            stroke="#e11d48"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M54 25 C66 15, 78 14, 88 27 M55 27 C64 20, 71 22, 74 32"
            stroke="#9f1239"
            strokeWidth="1"
          />
        </g>
        {/* Bat body, pointed ears & glowing crimson eyes */}
        <path
          d="M46 18 L44 11 L48 15 L52 15 L56 11 L54 18 C56 22, 56 30, 50 38 C44 30, 44 22, 46 18 Z"
          fill="#090305"
          stroke="#fb7185"
          strokeWidth="1.2"
        />
        <circle cx="48" cy="19" r="1.4" fill="#ff1e56" />
        <circle cx="52" cy="19" r="1.4" fill="#ff1e56" />
      </svg>
    </div>
  );
}

function Ring({
  value,
  total,
  color = '#e11d48',
  size = 104,
}: {
  value: number;
  total: number;
  color?: string;
  size?: number;
}) {
  const pct = total > 0 ? Math.min(100, (value / total) * 100) : 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#29171d" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${pct * 2.64} 264`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-semibold text-rose-50">{Math.round(pct)}%</span>
        <span className="text-[9px] text-rose-200/50">used</span>
      </div>
    </div>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: any;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="carnival-card w-full max-w-lg rounded-3xl p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-rose-900/30 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500 shadow-[0_0_10px_#e11d48]" />
            <h3 className="text-lg font-semibold text-rose-50">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-rose-500/40 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function normalizeLoadedData(rawObj: any): AppData {
  const merged: AppData = {
    ...seedData,
    ...rawObj,
    bank: typeof rawObj?.bank === 'number' ? rawObj.bank : seedData.bank,
    cash: rawObj?.cash === null || typeof rawObj?.cash === 'number' ? rawObj.cash : seedData.cash,
    monthlyBudget: typeof rawObj?.monthlyBudget === 'number' ? rawObj.monthlyBudget : seedData.monthlyBudget,
    monthlyIncome: typeof rawObj?.monthlyIncome === 'number' ? rawObj.monthlyIncome : seedData.monthlyIncome,
    horrorIntensity: rawObj?.horrorIntensity || seedData.horrorIntensity || 'balanced',
    soundEnabled: rawObj?.soundEnabled !== false,
    ambientDroneEnabled: rawObj?.ambientDroneEnabled === true,
    mealPreferences: {
      repetitionWindowDays:
        rawObj?.mealPreferences?.repetitionWindowDays === 7 ||
        rawObj?.mealPreferences?.repetitionWindowDays === 15 ||
        rawObj?.mealPreferences?.repetitionWindowDays === 30
          ? rawObj.mealPreferences.repetitionWindowDays
          : 15,
      mealSlot: rawObj?.mealPreferences?.mealSlot || 'Any',
      cuisineStyle: rawObj?.mealPreferences?.cuisineStyle || 'Any',
      maxBudget: typeof rawObj?.mealPreferences?.maxBudget === 'number' ? rawObj.mealPreferences.maxBudget : 60,
      equipmentNote: rawObj?.mealPreferences?.equipmentNote || 'Stovetop, tawa & basic pan',
    },
    transactions: Array.isArray(rawObj?.transactions) && rawObj.transactions.length
      ? rawObj.transactions
      : seedData.transactions,
    ingredients: Array.isArray(rawObj?.ingredients) && rawObj.ingredients.length
      ? rawObj.ingredients
      : seedData.ingredients,
    goals: Array.isArray(rawObj?.goals) && rawObj.goals.length
      ? rawObj.goals
      : seedData.goals,
    events: Array.isArray(rawObj?.events) ? rawObj.events : seedData.events || [],
    cookedMeals: Array.isArray(rawObj?.cookedMeals) ? rawObj.cookedMeals : [],
    shoppingList: Array.isArray(rawObj?.shoppingList) ? rawObj.shoppingList : [],
    recurringPayments: Array.isArray(rawObj?.recurringPayments)
      ? rawObj.recurringPayments.map((p: any) => ({
          ...p,
          startDate: p.startDate || `2026-11-${String(p.day || 26).padStart(2, '0')}`,
          day: p.day || (p.startDate ? Number(p.startDate.split('-')[2]) : 26),
          frequency: p.frequency || 'monthly',
          durationType: p.durationType || 'never',
          occurrencesRecorded: typeof p.occurrencesRecorded === 'number' ? p.occurrencesRecorded : 0,
          active: p.active !== false,
          autoDeduct: p.autoDeduct !== false,
        }))
      : seedData.recurringPayments || [],
  };
  return merged;
}

export default function PennyWiseApp() {
  const [page, setPage] = useState<Page>('Overview');
  const [data, setData] = useState<AppData>(seedData);
  const [ready, setReady] = useState(false);

  const [modal, setModal] = useState<'transaction' | 'ingredient' | 'goal' | null>(null);
  const [editTx, setEditTx] = useState<Transaction | null>(null);
  const [editIngredient, setEditIngredient] = useState<Ingredient | null>(null);

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const [chat, setChat] = useState<{ role: 'assistant' | 'user'; text: string }[]>([
    {
      role: 'assistant',
      text: 'Welcome inside the big top... I’m PennyWise v2. Ask me what you can afford, check your leftover budget, or let me conjure up a meal from your kitchen inventory.',
    },
  ]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  // Meal suggestion state
  const [mealRotation, setMealRotation] = useState(0);
  const [mealFeedback, setMealFeedback] = useState<string | null>(null);
  const [actualCookExpenseInput, setActualCookExpenseInput] = useState('');

  // Calendar & interactive date hover/click state
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(2026, 10, 1));
  const [todayLabel, setTodayLabel] = useState('');
  const [todayKey, setTodayKey] = useState(() => getTodayKey());
  const [hoveredDateKey, setHoveredDateKey] = useState<string | null>(null);
  const [selectedDateKey, setSelectedDateKey] = useState<string>(() => getTodayKey());

  // Event & Recurring payment forms
  const [showEventForm, setShowEventForm] = useState(false);
  const [showRecurringForm, setShowRecurringForm] = useState(false);
  const [editingRecurringId, setEditingRecurringId] = useState<string | null>(null);

  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState(() => getTodayKey());
  const [eventDetail, setEventDetail] = useState('');
  const [eventKind, setEventKind] = useState<CalendarEvent['kind']>('event');

  const [recName, setRecName] = useState('');
  const [recAmount, setRecAmount] = useState('');
  const [recCategory, setRecCategory] = useState('Subscription');
  const [recAccount, setRecAccount] = useState<'bank' | 'cash'>('bank');
  const [recKind, setRecKind] = useState<RecurringPayment['kind']>('subscription');
  const [recStartDate, setRecStartDate] = useState('2026-11-26');
  const [recFrequency, setRecFrequency] = useState<RecurringFrequency>('monthly');
  const [recDurationType, setRecDurationType] = useState<RecurringDurationType>('never');
  const [recEndDate, setRecEndDate] = useState('2026-12-31');
  const [recMaxOccurrences, setRecMaxOccurrences] = useState('6');
  const [recAutoDeduct, setRecAutoDeduct] = useState(true);

  // Bats swarm & spooky menu transition state
  const [bats, setBats] = useState<SwarmBat[]>([]);
  const [isMenuTransitioning, setIsMenuTransitioning] = useState(false);
  const [pageAnimKey, setPageAnimKey] = useState(0);
  const [actionToast, setActionToast] = useState<string | null>(null);
  const [clickWebs, setClickWebs] = useState<ClickWeb[]>([]);
  const [lanternPos, setLanternPos] = useState<{ x: number; y: number }>({ x: -300, y: -300 });
  const [lightningActive, setLightningActive] = useState(false);
  const [whisperIdx, setWhisperIdx] = useState(0);

  // Sync optional carnival organ drone state
  useEffect(() => {
    if (data.soundEnabled !== false && data.ambientDroneEnabled) {
      horrorSound.startCarnivalDrone();
    } else {
      horrorSound.stopCarnivalDrone();
    }
  }, [data.soundEnabled, data.ambientDroneEnabled]);

  // Rotate ghostly carnival whisper quote periodically
  useEffect(() => {
    const iv = setInterval(() => {
      setWhisperIdx((i) => (i + 1) % CARNIVAL_WHISPERS.length);
    }, 11000);
    return () => clearInterval(iv);
  }, []);

  // Occasional distant storm lightning flash behind the bottom clouds
  useEffect(() => {
    const triggerLightning = () => {
      setLightningActive(true);
      if (data.soundEnabled !== false && (data.horrorIntensity || 'balanced') !== 'subtle') {
        horrorSound.playDistantThunder();
      }
      setTimeout(() => setLightningActive(false), 900);
    };

    const timer = setInterval(() => {
      if (Math.random() < 0.65) {
        triggerLightning();
      }
    }, 18000);
    return () => clearInterval(timer);
  }, [data.soundEnabled, data.horrorIntensity]);

  // Global cursor lantern tracking + glowing spiderweb throw with silk pluck sound on click
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setLanternPos({ x: e.clientX, y: e.clientY });
    };

    const handleGlobalClick = (e: MouseEvent) => {
      horrorSound.playWebSnap();
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const web: ClickWeb = {
        id,
        x: e.clientX,
        y: e.clientY,
        size: 120 + Math.round(Math.random() * 48),
        rotation: Math.round(Math.random() * 360),
      };
      setClickWebs((prev) => [...prev.slice(-7), web]);
      setTimeout(() => {
        setClickWebs((prev) => prev.filter((w) => w.id !== id));
      }, 1550);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleGlobalClick);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  useEffect(() => {
    horrorSound.setEnabled(data.soundEnabled !== false);
  }, [data.soundEnabled]);

  const triggerBatSwarm = (count = 7, withSound = true) => {
    const intensity = data.horrorIntensity || 'balanced';
  const budgetRatio = data.monthlyBudget > 0 ? t.monthExpenses / data.monthlyBudget : 0;
  const isBudgetCursed = budgetRatio >= 0.85;
    const actualCount =
      intensity === 'subtle'
        ? Math.max(3, Math.ceil(count * 0.5))
        : intensity === 'full'
        ? count + 5
        : count;

    if (withSound && data.soundEnabled !== false) {
      horrorSound.playBatSwarm(intensity);
    }

    const spawned: SwarmBat[] = Array.from({ length: actualCount }, (_, idx) => {
      const spreadStart = 8 + ((idx * 84) / Math.max(1, actualCount - 1)) + (Math.random() * 10 - 5);
      return {
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        startX: Math.max(4, Math.min(92, spreadStart)),
        swayX: (idx % 2 === 0 ? 1 : -1) * (35 + Math.random() * 55),
        endX: Math.random() * 80 - 40,
        scale: 0.72 + Math.random() * 0.52,
        durationMs: 1150 + Math.random() * 380,
        delayMs: idx * 55,
      };
    });

    setBats((prev) => [...prev.slice(-14), ...spawned]);
    setTimeout(() => {
      setBats((prev) => prev.filter((b) => !spawned.some((s) => s.id === b.id)));
    }, 2100);
  };

  // Navigate between menus: first unleash rising bats + wing audio + dark shadow curtain, then reveal new menu
  const handleMenuChange = (targetPage: Page) => {
    if (targetPage === page) {
      triggerBatSwarm(5, true);
      return;
    }
    setIsMenuTransitioning(true);
    triggerBatSwarm(9, true);

    setTimeout(() => {
      setPage(targetPage);
      setPageAnimKey((k) => k + 1);
    }, 340);

    setTimeout(() => {
      setIsMenuTransitioning(false);
    }, 760);
  };

  const notifyAction = (msg: string, withBats = true) => {
    setActionToast(msg);
    if (withBats) triggerBatSwarm(4, true);
    setTimeout(() => {
      setActionToast((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  const [hasLoadedInitial, setHasLoadedInitial] = useState(false);

  // Load saved data from local disk database (/api/state) first, falling back to localStorage
  useEffect(() => {
    let cancelled = false;
    (async () => {
      let loaded: AppData | null = null;
      try {
        const res = await fetch('/api/state', { cache: 'no-store' });
        if (res.ok) {
          const json = await res.json();
          if (json?.found && json?.data) {
            loaded = normalizeLoadedData(json.data);
          }
        }
      } catch {
        // Fallback to localStorage if API unreachable
      }

      if (!loaded) {
        try {
          const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
          const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
          if (rawV2) {
            loaded = normalizeLoadedData(JSON.parse(rawV2));
          } else if (rawV1) {
            loaded = normalizeLoadedData(JSON.parse(rawV1));
          }
        } catch {
          // Ignore parse errors
        }
      }

      if (!cancelled) {
        if (loaded) {
          setData(loaded);
        }
        setHasLoadedInitial(true);
        setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const n = new Date();
    const key = formatLocalDateKey(n);
    setTodayKey(key);
    setSelectedDateKey((prev) => prev || key);
    setTodayLabel(
      n.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    );
    setEventDate((prev) => prev || key);
    setCalendarMonth(new Date(n.getFullYear(), n.getMonth(), 1));
  }, []);

  // Persist every change immediately to both localStorage AND disk (/api/state -> data/pennywise-db.json)
  useEffect(() => {
    if (!ready || !hasLoadedInitial) return;
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(data));
      localStorage.setItem(STORAGE_KEY_V1, JSON.stringify(data));
    } catch {
      // Ignore storage quota issues
    }

    const controller = new AbortController();
    fetch('/api/state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
    }).catch(() => {});

    return () => controller.abort();
  }, [data, ready, hasLoadedInitial]);

  // Process due recurring payments locally (never touches real bank accounts)
  useEffect(() => {
    if (!ready) return;
    const processDue = () => {
      const now = new Date();
      const currentKey = formatLocalDateKey(now);
      const year = now.getFullYear();
      const monthIdx = now.getMonth();

      setData((current) => {
        const payments = current.recurringPayments || [];
        let changed = false;
        const additions: Transaction[] = [];

        const updatedPayments = payments.map((p) => {
          if (!p.active || !p.autoDeduct || isRecurringCompleted(p, currentKey)) {
            return p;
          }
          const occs = getRecurringOccurrencesInMonth(p, year, monthIdx);
          const dueDates = occs.filter((occDate) => occDate <= currentKey);
          if (!dueDates.length) return p;

          let nextPayment = { ...p };
          for (const occDate of dueDates) {
            const txId = `rec-${p.id}-${occDate}`;
            const alreadyExists = current.transactions.some((tx) => tx.id === txId) ||
              additions.some((tx) => tx.id === txId);
            if (alreadyExists) continue;
            if (p.lastProcessedDate && p.lastProcessedDate >= occDate) continue;

            const recordedSoFar = nextPayment.occurrencesRecorded ?? 0;
            if (
              nextPayment.durationType === 'occurrences' &&
              nextPayment.maxOccurrences &&
              recordedSoFar >= nextPayment.maxOccurrences
            ) {
              break;
            }

            changed = true;
            additions.push({
              id: txId,
              type: 'expense',
              title: p.name,
              amount: p.amount,
              category: p.category || (p.kind === 'sip' ? 'Investments' : 'Bills'),
              account: p.account,
              date: occDate,
              note: 'Simulated local recurring payment (no real bank debit)',
              recurringId: p.id,
            });
            nextPayment = {
              ...nextPayment,
              lastProcessedDate: occDate,
              lastProcessedMonth: occDate.slice(0, 7),
              occurrencesRecorded: recordedSoFar + 1,
            };
          }

          return nextPayment;
        });

        if (!changed) return current;
        return {
          ...current,
          recurringPayments: updatedPayments,
          transactions: [...additions, ...current.transactions],
        };
      });
    };

    processDue();
    const timer = setInterval(processDue, 60000);
    return () => clearInterval(timer);
  }, [ready]);

  const t = useMemo(() => totals(data), [data]);
  const currentMonthPrefix = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;

  const chartData = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - 6 + i);
        const date = formatLocalDateKey(d);
        return {
          day: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
          spent: data.transactions
            .filter((x) => x.type === 'expense' && !x.planned && x.date === date)
            .reduce((sum, x) => sum + x.amount, 0),
        };
      }),
    [data]
  );

  const bank = useMemo(() => balance(data, 'bank'), [data]);
  const cash = data.cash === null ? null : balance(data, 'cash');
  const allAvailable = bank + (cash || 0);

  const spentBy = (cat: string) =>
    data.transactions
      .filter(
        (x) =>
          x.type === 'expense' &&
          !x.planned &&
          x.category === cat &&
          x.date.startsWith(currentMonthPrefix)
      )
      .reduce((s, x) => s + x.amount, 0);

  const addTransaction = (tx: Transaction) => {
    setData((d) => ({
      ...d,
      transactions: editTx
        ? d.transactions.map((x) => (x.id === editTx.id ? tx : x))
        : [tx, ...d.transactions],
    }));
    setEditTx(null);
    setModal(null);
    notifyAction(editTx ? 'Transaction updated in ledger.' : 'Transaction logged in ledger.');
  };

  const removeTransaction = (id: string) => {
    if (confirm('Delete this transaction? The account balance will be recalculated.')) {
      setData((d) => ({
        ...d,
        transactions: d.transactions.filter((x) => x.id !== id),
      }));
      notifyAction('Transaction removed.', false);
    }
  };

  const saveIngredientItem = (item: Ingredient) => {
    setData((d) => ({
      ...d,
      ingredients: editIngredient
        ? d.ingredients.map((x) => (x.id === editIngredient.id ? item : x))
        : [item, ...d.ingredients],
    }));
    setEditIngredient(null);
    setModal(null);
    notifyAction(editIngredient ? 'Inventory item updated.' : 'Added to kitchen inventory.');
  };

  const addGoal = (g: any) => {
    setData((d) => ({ ...d, goals: [...d.goals, g] }));
    setModal(null);
    notifyAction('New savings goal created.');
  };

  // Calendar events & occurrences
  const saveCalendarEvent = () => {
    if (!eventTitle.trim() || !eventDate) return;
    const ev: CalendarEvent = {
      id: crypto.randomUUID(),
      title: eventTitle.trim(),
      date: eventDate,
      detail: eventDetail.trim() || undefined,
      kind: eventKind,
    };
    setData((d) => ({
      ...d,
      events: [...(d.events || []), ev],
    }));
    setEventTitle('');
    setEventDetail('');
    setShowEventForm(false);
    setSelectedDateKey(eventDate);
    notifyAction('Calendar event saved.');
  };

  const deleteCalendarEvent = (id: string) => {
    if (confirm('Delete this calendar event?')) {
      setData((d) => ({
        ...d,
        events: (d.events || []).filter((e) => e.id !== id),
      }));
      notifyAction('Calendar event deleted.', false);
    }
  };

  // Recurring payments CRUD
  const resetRecurringForm = () => {
    setEditingRecurringId(null);
    setRecName('');
    setRecAmount('');
    setRecCategory('Subscription');
    setRecAccount('bank');
    setRecKind('subscription');
    setRecStartDate(todayKey || '2026-11-26');
    setRecFrequency('monthly');
    setRecDurationType('never');
    setRecEndDate('2026-12-31');
    setRecMaxOccurrences('6');
    setRecAutoDeduct(true);
    setShowRecurringForm(false);
  };

  const startEditingRecurring = (p: RecurringPayment) => {
    setEditingRecurringId(p.id);
    setRecName(p.name);
    setRecAmount(String(p.amount));
    setRecCategory(p.category || 'Subscription');
    setRecAccount(p.account);
    setRecKind(p.kind);
    setRecStartDate(p.startDate || `2026-11-${String(p.day || 1).padStart(2, '0')}`);
    setRecFrequency(p.frequency || 'monthly');
    setRecDurationType(p.durationType || 'never');
    setRecEndDate(p.endDate || '2026-12-31');
    setRecMaxOccurrences(String(p.maxOccurrences || 6));
    setRecAutoDeduct(p.autoDeduct);
    setShowRecurringForm(true);
  };

  const saveRecurring = () => {
    const amount = Number(recAmount);
    if (!recName.trim() || !Number.isFinite(amount) || amount <= 0 || !recStartDate) return;
    const anchorDate = parseIsoDate(recStartDate);
    const dayNum = anchorDate.getDate();

    const payload: RecurringPayment = {
      id: editingRecurringId || crypto.randomUUID(),
      name: recName.trim(),
      amount,
      category: recCategory.trim() || (recKind === 'sip' ? 'Investments' : 'Subscription'),
      account: recAccount,
      kind: recKind,
      startDate: recStartDate,
      day: dayNum,
      frequency: recFrequency,
      durationType: recDurationType,
      endDate: recDurationType === 'until_date' ? recEndDate : undefined,
      maxOccurrences:
        recDurationType === 'occurrences' ? Math.max(1, Number(recMaxOccurrences) || 1) : undefined,
      occurrencesRecorded: editingRecurringId
        ? (data.recurringPayments || []).find((x) => x.id === editingRecurringId)?.occurrencesRecorded ?? 0
        : 0,
      active: true,
      autoDeduct: recAutoDeduct,
      lastProcessedDate: editingRecurringId
        ? (data.recurringPayments || []).find((x) => x.id === editingRecurringId)?.lastProcessedDate
        : undefined,
      lastProcessedMonth: editingRecurringId
        ? (data.recurringPayments || []).find((x) => x.id === editingRecurringId)?.lastProcessedMonth
        : undefined,
    };

    setData((d) => {
      const existing = d.recurringPayments || [];
      const nextList = editingRecurringId
        ? existing.map((item) => (item.id === editingRecurringId ? payload : item))
        : [...existing, payload];
      return { ...d, recurringPayments: nextList };
    });

    resetRecurringForm();
    notifyAction(editingRecurringId ? 'Recurring schedule updated.' : 'Recurring payment added.');
  };

  const toggleRecurring = (id: string) => {
    setData((d) => ({
      ...d,
      recurringPayments: (d.recurringPayments || []).map((p) =>
        p.id === id ? { ...p, active: !p.active } : p
      ),
    }));
    notifyAction('Recurring payment status toggled.', false);
  };

  const deleteRecurring = (id: string) => {
    if (confirm('Delete this recurring payment? Future occurrences will be removed from the calendar.')) {
      setData((d) => ({
        ...d,
        recurringPayments: (d.recurringPayments || []).filter((p) => p.id !== id),
      }));
      notifyAction('Recurring payment deleted.', false);
    }
  };

  // Calendar month & day occurrence lookups
  const monthLabel = calendarMonth.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });
  const monthPrefix = `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth() + 1).padStart(2, '0')}`;

  const calendarCells = () => {
    const first = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  };

  const dateKey = (day: number) =>
    `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const monthEvents = useMemo(
    () => (data.events || []).filter((e) => e.date.startsWith(monthPrefix)),
    [data.events, monthPrefix]
  );

  const recurringOccurrences = useMemo(() => {
    const list: {
      id: string;
      recurringId: string;
      title: string;
      date: string;
      detail: string;
      amount: number;
      kind: 'bill';
      recurring: true;
    }[] = [];

    for (const p of data.recurringPayments || []) {
      if (!p.active || isRecurringCompleted(p)) continue;
      const dates = getRecurringOccurrencesInMonth(
        p,
        calendarMonth.getFullYear(),
        calendarMonth.getMonth()
      );
      for (const occDate of dates) {
        list.push({
          id: `${p.id}-${occDate}`,
          recurringId: p.id,
          title: p.name,
          date: occDate,
          amount: p.amount,
          detail: `${money(p.amount)} · ${p.frequency} · ${p.kind === 'sip' ? 'SIP' : 'Recurring payment'}${p.autoDeduct ? ' · Auto-simulated' : ' · Reminder'}`,
          kind: 'bill',
          recurring: true,
        });
      }
    }
    return list;
  }, [data.recurringPayments, calendarMonth]);

  const getItemsForDate = (targetKey: string) => {
    const dayEvs = (data.events || [])
      .filter((e) => e.date === targetKey)
      .map((e) => ({
        id: e.id,
        title: e.title,
        date: e.date,
        detail: e.detail || e.kind,
        kind: e.kind,
        recurring: false as const,
      }));

    // Also include active recurring occurrences matching targetKey across any month
    const targetDateObj = parseIsoDate(targetKey);
    const recItems: {
      id: string;
      title: string;
      date: string;
      detail: string;
      kind: 'bill';
      recurring: true;
    }[] = [];

    for (const p of data.recurringPayments || []) {
      if (!p.active || isRecurringCompleted(p, targetKey)) continue;
      const occs = getRecurringOccurrencesInMonth(
        p,
        targetDateObj.getFullYear(),
        targetDateObj.getMonth()
      );
      if (occs.includes(targetKey)) {
        recItems.push({
          id: `${p.id}-${targetKey}`,
          title: p.name,
          date: targetKey,
          amount: p.amount,
          detail: `${money(p.amount)} · ${p.frequency} · ${p.account} · ${p.autoDeduct ? 'Auto-simulated' : 'Reminder'}`,
          kind: 'bill',
          recurring: true,
        } as any);
      }
    }

    return [...recItems, ...dayEvs];
  };

  const activeInspectionKey = hoveredDateKey || selectedDateKey || todayKey;
  const inspectedDayItems = useMemo(
    () => getItemsForDate(activeInspectionKey),
    [activeInspectionKey, data.events, data.recurringPayments]
  );

  // Meal suggestions evaluation
  const mealPrefs: MealPreferences = data.mealPreferences || {
    repetitionWindowDays: 15,
    mealSlot: 'Any',
    cuisineStyle: 'Any',
    maxBudget: 60,
    equipmentNote: 'Stovetop, tawa & basic pan',
  };

  const evaluatedMeals = useMemo(
    () => evaluateMeals(data.ingredients, data.cookedMeals || [], mealPrefs, mealRotation),
    [data.ingredients, data.cookedMeals, mealPrefs, mealRotation]
  );

  const currentMealEval = evaluatedMeals[0] || null;

  const handleCookThisMeal = () => {
    if (!currentMealEval) return;
    const { recipe, consumedIngredients } = currentMealEval;
    const nowIso = new Date().toISOString();
    const cookedKey = getTodayKey();
    const numericExpense = Number(actualCookExpenseInput);
    const hasActualExpense = Number.isFinite(numericExpense) && numericExpense > 0;

    const summaryLabels: string[] = [];

    setData((d) => {
      const nextIngredients = d.ingredients.map((ing) => {
        const match = consumedIngredients.find(
          (c) => c.inventoryItemId === ing.id || c.name.toLowerCase() === ing.name.toLowerCase()
        );
        if (!match || match.deductAmount <= 0) return ing;

        const updatedQty = deductIngredientQuantity(ing.quantity, match.deductAmount, match.unit);
        summaryLabels.push(`${ing.name}: ${ing.quantity} → ${updatedQty}`);
        return {
          ...ing,
          quantity: updatedQty,
          consumedCount: (ing.consumedCount ?? 0) + 1,
        };
      });

      const newCookedRecord: CookedMealRecord = {
        id: crypto.randomUUID(),
        recipeId: recipe.id,
        recipeName: recipe.name,
        cookedAt: nowIso,
        dateKey: cookedKey,
        consumedSummary: summaryLabels,
        loggedExpenseAmount: hasActualExpense ? numericExpense : undefined,
      };

      const nextTransactions = hasActualExpense
        ? [
            {
              id: `meal-${crypto.randomUUID()}`,
              type: 'expense' as const,
              title: `Cooked: ${recipe.name}`,
              amount: numericExpense,
              category: 'Food and groceries',
              account: 'cash' as const,
              date: cookedKey,
              note: `Actual grocery/meal spend logged when cooking ${recipe.name}`,
            },
            ...d.transactions,
          ]
        : d.transactions;

      return {
        ...d,
        ingredients: nextIngredients,
        cookedMeals: [newCookedRecord, ...(d.cookedMeals || [])],
        transactions: nextTransactions,
      };
    });

    setActualCookExpenseInput('');
    setMealRotation((r) => r + 1);
    setMealFeedback(
      `Cooked "${recipe.name}"! Consumed ingredients deducted from inventory${hasActualExpense ? ` and ${money(numericExpense)} logged as food expense` : ''}. Won't repeat for ${mealPrefs.repetitionWindowDays} days.`
    );
    notifyAction(`Cooked ${recipe.name} — inventory updated!`);
  };

  // Inventory analytics (low stock, expiring soon, shopping items)
  const lowStockIngredients = useMemo(() => {
    return data.ingredients.filter((ing) => {
      const q = ing.quantity.trim().toLowerCase();
      if (!q || q === '0' || q.startsWith('0 ') || q.includes('a few') || q.includes('some')) {
        return true;
      }
      const numMatch = q.match(/^(\d+(?:\.\d+)?)/);
      if (numMatch) {
        const val = Number(numMatch[1]);
        const thresh = ing.lowStockThreshold ?? 1;
        return val <= thresh;
      }
      return false;
    });
  }, [data.ingredients]);

  const expiringIngredients = useMemo(() => {
    const now = new Date();
    const soonLimit = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 5);
    const soonKey = formatLocalDateKey(soonLimit);
    return data.ingredients.filter((ing) => ing.expiry && ing.expiry <= soonKey);
  }, [data.ingredients]);

  const shoppingList = data.shoppingList || [];
  const addShoppingItem = (item: string) => {
    const clean = item.trim();
    if (!clean) return;
    setData((d) => ({
      ...d,
      shoppingList: Array.from(new Set([...(d.shoppingList || []), clean])),
    }));
  };
  const removeShoppingItem = (item: string) => {
    setData((d) => ({
      ...d,
      shoppingList: (d.shoppingList || []).filter((x) => x !== item),
    }));
  };

  const upcomingTotals = useMemo(
    () => getUpcomingPaymentTotals(data.recurringPayments || [], todayKey),
    [data.recurringPayments, todayKey]
  );

  const activeRecurring = useMemo(
    () => (data.recurringPayments || []).filter((p) => !isRecurringCompleted(p, todayKey)),
    [data.recurringPayments, todayKey]
  );
  const completedRecurring = useMemo(
    () => (data.recurringPayments || []).filter((p) => isRecurringCompleted(p, todayKey)),
    [data.recurringPayments, todayKey]
  );

  const sendChat = async () => {
    if (!message.trim() || busy) return;
    const text = message.trim();
    setMessage('');
    setChat((c) => [...c, { role: 'user', text }]);
    setBusy(true);
    triggerBatSwarm(3, false);
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          context: {
            bank,
            remainingBudget: t.remaining,
            monthlyExpenses: t.monthExpenses,
            goals: data.goals,
            ingredients: data.ingredients,
          },
        }),
      });
      const out = await res.json();
      setChat((c) => [...c, { role: 'assistant', text: out.reply || 'I could not respond.' }]);
    } catch {
      setChat((c) => [
        ...c,
        { role: 'assistant', text: 'I could not reach the local assistant. Please try again.' },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const categorySpend = [
    ['Food and groceries', spentBy('Food and groceries'), '#e11d48'],
    ['Personal care', spentBy('Personal care'), '#fb7185'],
    ['Entertainment', spentBy('Entertainment'), '#f43f5e'],
    ['Investments', spentBy('Investments'), '#fda4af'],
  ] as const;

  const intensity = data.horrorIntensity || 'balanced';
  const budgetRatio = data.monthlyBudget > 0 ? t.monthExpenses / data.monthlyBudget : 0;
  const isBudgetCursed = budgetRatio >= 0.85;

  return (
    <div
      data-horror-intensity={intensity}
      className="relative min-h-screen overflow-x-hidden pb-24 md:pb-8"
    >
      {/* Crimson Lantern Cursor Aura */}
      <div
        className="horror-lantern-glow pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(240px circle at ${lanternPos.x}px ${lanternPos.y}px, rgba(225, 29, 72, 0.14), rgba(159, 18, 57, 0.04) 45%, transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* Atmospheric fog & haunted carnival accents */}
      <div
        className="animate-fog-drift pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 75% 15%, rgba(190, 18, 60, 0.16), transparent 45%), radial-gradient(ellipse at 20% 80%, rgba(127, 29, 29, 0.14), transparent 50%)',
        }}
        aria-hidden="true"
      />

      {/* Bottom Rolling Storm Clouds, Distant Lightning & Haunted Carnival Silhouette */}
      <BottomStormCloudsAndCarnival lightningActive={lightningActive} />
      <ContinuousBloodRain />
      <CornerCobweb className="fixed left-0 top-0 z-10" />
      <CornerCobweb className="fixed right-0 top-0 z-10 -scale-x-100" />
      <HangingSpider className="fixed right-8 top-0 z-30" />
      <HangingSpider className="fixed left-[265px] top-0 z-30 hidden lg:flex" />

      {/* Glowing spiderwebs thrown wherever you click */}
      {clickWebs.map((w) => (
        <GlowingClickWeb key={w.id} web={w} />
      ))}

      {/* Floating crimson carnival balloons */}
      <RedBalloonMotif
        size={34}
        className="animate-balloon-float fixed right-6 top-24 z-10 hidden lg:block"
      />
      <RedBalloonMotif
        size={26}
        className="animate-balloon-float fixed bottom-28 right-12 z-10 hidden xl:block"
      />

      {/* Peering crimson eyes lurking in the dark corners */}
      <HauntedEyes className="fixed bottom-24 left-6 z-10 hidden md:flex" />
      <HauntedEyes className="fixed top-6 left-1/2 -translate-x-1/2 z-10 opacity-75" />

      {/* Dark shadow veil sweep during menu transitions */}
      {isMenuTransitioning && (
        <div
          className="animate-shadow-veil pointer-events-none fixed inset-0 z-40 bg-gradient-to-t from-[#190409] via-[#090204]/95 to-transparent backdrop-blur-[2px]"
          aria-hidden="true"
        />
      )}

      {/* Swarming bats rising from bottom to top */}
      {bats.map((b) => (
        <SpookySwarmBat key={b.id} bat={b} />
      ))}

      {/* Subtle action toast */}
      {actionToast && (
        <div className="fixed right-4 top-20 z-50 flex items-center gap-2 rounded-2xl border border-rose-500/40 bg-[#1a0b10]/95 px-4 py-2.5 text-xs font-medium text-rose-100 shadow-lg backdrop-blur-md">
          <Skull size={14} className="text-rose-400" />
          <span>{actionToast}</span>
        </div>
      )}

      <div className="relative z-20 mx-auto flex max-w-[1440px]">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-[256px] shrink-0 flex-col border-r border-rose-950/50 bg-[#08070a]/85 px-5 py-7 backdrop-blur-xl md:flex">
          <div className="blood-drip-bar mb-8 flex items-center gap-3 pb-4">
            <div className="green-gradient flex h-11 w-11 items-center justify-center rounded-2xl">
              <Skull size={22} />
            </div>
            <div>
              <div className="font-carnival text-2xl tracking-wider text-rose-50">
                PennyWise<span className="ml-1 text-rose-500">v2</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-300/60">
                HAUNTED CARNIVAL LEDGER
              </div>
            </div>
          </div>

          <div className="mb-2.5 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-200/40">
            Carnival Tents
          </div>
          <nav className="space-y-1">
            {nav.map((n) => (
              <button
                key={n.name}
                onClick={() => handleMenuChange(n.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] transition ${
                  page === n.name
                    ? 'nav-active font-semibold'
                    : 'text-slate-400 hover:bg-rose-950/30 hover:text-rose-100'
                }`}
              >
                <n.icon size={17} />
                <span>{n.name}</span>
                {n.tag && (
                  <span className="ml-auto rounded-full bg-rose-600/25 px-2 py-0.5 text-[9px] font-bold text-rose-300">
                    {n.tag}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Horror intensity & Bat Wing Audio controls */}
          <div className="mt-6 rounded-2xl border border-rose-900/45 bg-rose-950/20 p-3.5 shadow-[inset_0_0_24px_rgba(159,18,57,0.14)]">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-200">
                <Flame size={13} className="text-rose-400" />
                Horror & Audio
              </span>
              <button
                type="button"
                onClick={() => {
                  const next = data.soundEnabled === false;
                  setData((d) => ({ ...d, soundEnabled: next }));
                  horrorSound.setEnabled(next);
                  if (next) horrorSound.playBatSwarm(intensity);
                }}
                title={data.soundEnabled === false ? 'Unmute bat wing sounds' : 'Mute bat wing sounds'}
                className={`flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-semibold transition ${
                  data.soundEnabled !== false
                    ? 'border-rose-500/40 bg-rose-600/25 text-rose-200'
                    : 'border-white/10 bg-black/40 text-slate-400'
                }`}
              >
                {data.soundEnabled !== false ? <Volume2 size={11} /> : <VolumeX size={11} />}
                {data.soundEnabled !== false ? 'SFX On' : 'Muted'}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {(['subtle', 'balanced', 'full'] as HorrorIntensity[]).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() =>
                    setData((d) => ({ ...d, horrorIntensity: lvl }))
                  }
                  className={`rounded-lg py-1.5 text-[10px] font-semibold capitalize transition ${
                    intensity === lvl
                      ? 'bg-rose-600 text-white'
                      : 'bg-black/40 text-slate-400 hover:text-rose-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="mt-2.5 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const nextDrone = !data.ambientDroneEnabled;
                  setData((d) => ({ ...d, ambientDroneEnabled: nextDrone }));
                }}
                className={`flex-1 rounded-lg border py-1.5 text-[10px] font-semibold transition ${
                  data.ambientDroneEnabled
                    ? 'border-rose-500/50 bg-rose-600/30 text-rose-100'
                    : 'border-white/10 bg-black/40 text-slate-400 hover:text-rose-200'
                }`}
              >
                {data.ambientDroneEnabled ? 'Organ Drone: On' : 'Organ Drone: Off'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightningActive(true);
                  if (data.soundEnabled !== false) horrorSound.playDistantThunder();
                  setTimeout(() => setLightningActive(false), 900);
                }}
                title="Summon storm lightning & thunder"
                className="rounded-lg border border-white/10 bg-black/40 px-2 py-1.5 text-rose-300 hover:border-rose-500/40"
              >
                <CloudLightning size={12} />
              </button>
            </div>
          </div>

          <div className="mt-auto rounded-2xl border border-rose-900/30 bg-gradient-to-br from-rose-950/30 to-black/50 p-4">
            <div className="mb-1.5 flex items-center gap-2 text-rose-300">
              <Lightbulb size={15} />
              <span className="text-xs font-semibold">Carnival Whisper</span>
            </div>
            <p className="text-xs italic leading-5 text-rose-100/80">
              {CARNIVAL_WHISPERS[whisperIdx]}
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round(budgetRatio * 100))}%` }}
              />
            </div>
            <p className="mt-2 text-[10px] text-rose-200/50">
              {isBudgetCursed
                ? '⚠ Cursed Zone: 85%+ budget consumed!'
                : 'Disk + Browser Sync · Zero Paid APIs'}
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-7 md:px-9 md:py-8">
          <header className="blood-drip-bar mb-8 flex flex-wrap items-center justify-between gap-4 pb-5">
            <div>
              <div className="mb-1 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-400">
                <span>{todayLabel || 'Your local date'}</span>
                <span className="rounded-full border border-rose-500/30 bg-rose-950/40 px-2 py-0.5 text-[10px] text-rose-200">
                  {intensity} horror
                </span>
              </div>
              <h1 className="font-carnival text-3xl tracking-wide text-rose-50 sm:text-4xl">
                {page === 'Overview'
                  ? 'Step Into The Midnight Ledger'
                  : page === 'AI Assistant'
                  ? 'Whisper To The Carnival Oracle'
                  : page === 'Kitchen'
                  ? 'What Lurks In The Pantry?'
                  : page === 'Savings'
                  ? 'Lock Away Your Crimson Reserves'
                  : page === 'Calendar'
                  ? 'Dates Marked In Crimson'
                  : 'Every Coin Accounted For'}
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                {page === 'Overview'
                  ? 'Haunted-carnival clarity across balances, budgets, recurring rites, and pantry stock.'
                  : page === 'AI Assistant'
                  ? 'Deterministic local rules grounded in your saved balances, budget, and kitchen.'
                  : 'Readable, responsive, and safely persisted in your browser localStorage.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = data.soundEnabled === false;
                  setData((d) => ({ ...d, soundEnabled: next }));
                  horrorSound.setEnabled(next);
                  if (next) horrorSound.playBatSwarm(intensity);
                }}
                className="btn btn-quiet flex items-center gap-1.5 px-3 py-2 text-xs md:hidden"
                title="Toggle bat wing sound effects"
              >
                {data.soundEnabled !== false ? <Volume2 size={14} className="text-rose-400" /> : <VolumeX size={14} />}
              </button>
              <div className="hidden rounded-full border border-rose-900/40 bg-rose-950/20 px-3 py-2 text-[11px] text-rose-200/80 sm:flex sm:items-center sm:gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                Saved to disk & browser
              </div>
              <button
                onClick={() => {
                  setEditTx(null);
                  setModal('transaction');
                  triggerBatSwarm(3, false);
                }}
                className="btn btn-primary flex items-center gap-2 text-xs"
              >
                <Plus size={16} />
                <span className="hidden sm:inline">Add transaction</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </header>

          <div key={pageAnimKey} className="animate-spooky-page">
          {/* OVERVIEW PAGE */}
          {page === 'Overview' && (
            <div className="space-y-6">
              <section className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
                <div className="carnival-card relative overflow-hidden rounded-[26px] p-5 sm:p-7">
                  <BloodDrips className="absolute left-0 top-0" />
                  <div className="relative">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-rose-200/80">
                        <Wallet size={15} className="text-rose-400" />
                        Total money available
                      </div>
                      <span className="pill">Snapshot · 18 Nov</span>
                    </div>
                    <div className="text-4xl font-bold tracking-tight text-white sm:text-[42px]">
                      {money(allAvailable)}
                    </div>
                    <div className="mt-2 text-xs text-slate-400">
                      Bank + known cash balance (planned reserves excluded from spend)
                    </div>
                    <div className="mt-8 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-rose-900/30 bg-black/35 p-4">
                        <div className="mb-2 flex items-center gap-2 text-xs text-slate-300">
                          <span className="h-2 w-2 rounded-full bg-rose-500" />
                          Bank balance
                        </div>
                        <div className="text-xl font-semibold text-white">{money(bank)}</div>
                        <button
                          onClick={() => {
                            const v = prompt(
                              'Enter your current bank balance (₹):',
                              String(bank)
                            );
                            if (
                              v !== null &&
                              v.trim() !== '' &&
                              Number.isFinite(Number(v)) &&
                              Number(v) >= 0
                            ) {
                              const desired = Number(v);
                              const deltaFromTx = bank - (Number.isFinite(data.bank) ? Number(data.bank) : 8377);
                              setData((d) => ({ ...d, bank: desired - deltaFromTx }));
                              notifyAction('Bank balance updated & saved.');
                            }
                          }}
                          className="mt-1 text-[11px] font-medium text-rose-400 hover:text-rose-300"
                        >
                          Update bank balance
                        </button>
                      </div>
                      <div className="rounded-2xl border border-rose-900/30 bg-black/35 p-4">
                        <div className="mb-2 flex items-center gap-2 text-xs text-slate-300">
                          <span className="h-2 w-2 rounded-full bg-rose-300" />
                          Cash balance
                        </div>
                        <div className="text-xl font-semibold text-white">
                          {cash === null ? 'Not set' : money(cash)}
                        </div>
                        <button
                          onClick={() => {
                            const v = prompt(
                              'Enter your current cash balance (₹):',
                              cash === null ? '' : String(cash)
                            );
                            if (
                              v !== null &&
                              v.trim() !== '' &&
                              Number.isFinite(Number(v)) &&
                              Number(v) >= 0
                            ) {
                              setData((d) => ({ ...d, cash: Number(v) }));
                              notifyAction('Cash balance updated.');
                            }
                          }}
                          className="mt-1 text-[11px] font-medium text-rose-400 hover:text-rose-300"
                        >
                          {cash === null ? 'Set cash balance' : 'Update cash balance'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`carnival-card rounded-[26px] p-5 sm:p-6 ${isBudgetCursed ? 'cursed-card-alert cracked-glass-overlay' : ''}`}>
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">
                        Monthly spending {isBudgetCursed && <span className="ml-1 font-bold text-rose-400">· CURSED ZONE</span>}
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-white">
                        {money(t.monthExpenses)}{' '}
                        <span className="text-xs font-normal text-slate-400">
                          / {money(data.monthlyBudget)}
                        </span>
                      </p>
                    </div>
                    <Ring value={t.monthExpenses} total={data.monthlyBudget} size={88} />
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-rose-950/60">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-600 to-rose-400"
                      style={{
                        width: `${Math.min(100, (t.monthExpenses / Math.max(1, data.monthlyBudget)) * 100)}%`,
                      }}
                    />
                  </div>
                  <div className="mt-4 flex justify-between text-xs">
                    <span className="text-slate-400">Remaining budget</span>
                    <span className="font-semibold text-rose-300">{money(t.remaining)}</span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/[0.06] bg-black/30 p-3">
                      <p className="text-[10px] text-slate-400">Daily average</p>
                      <p className="mt-1 font-semibold text-white">{money(t.daily)}</p>
                    </div>
                    <div className="rounded-xl border border-white/[0.06] bg-black/30 p-3">
                      <p className="text-[10px] text-slate-400">Expected income</p>
                      <p className="mt-1 font-semibold text-white">₹12,000</p>
                      <p className="text-[10px] text-slate-400">5 Dec 2026</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="grid gap-4 sm:grid-cols-3">
                <Stat
                  icon={ArrowDownLeft}
                  label="Monthly income"
                  value={money(t.monthIncome)}
                  sub="Recorded this month"
                  color="rose"
                />
                <Stat
                  icon={ArrowUpRight}
                  label="Monthly expenses"
                  value={money(t.monthExpenses)}
                  sub={`${data.transactions.filter((x) => x.type === 'expense' && !x.planned).length} recorded expenses`}
                  color="crimson"
                />
                <Stat
                  icon={ShieldCheck}
                  label="Protected reserves"
                  value="₹3,100"
                  sub="Planned earmarks · not deducted"
                  color="ghost"
                />
              </section>

              <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-white">Spending rhythm</h2>
                      <p className="mt-1 text-xs text-slate-400">Daily outflow · last 7 days</p>
                    </div>
                    <span className="pill">Last 7 days</span>
                  </div>
                  <div className="h-[210px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="crimsonSpendFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#e11d48" stopOpacity={0.36} />
                            <stop offset="100%" stopColor="#e11d48" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#ffffff" strokeOpacity={0.06} vertical={false} />
                        <XAxis
                          dataKey="day"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#a8a2ad', fontSize: 11 }}
                        />
                        <Tooltip
                          contentStyle={{
                            background: '#140c10',
                            border: '1px solid rgba(225,29,72,0.4)',
                            borderRadius: 12,
                            color: '#fff',
                          }}
                          formatter={(v: any) => money(Number(v))}
                        />
                        <Area
                          type="monotone"
                          dataKey="spent"
                          stroke="#e11d48"
                          strokeWidth={2.5}
                          fill="url(#crimsonSpendFill)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-white">Where it goes</h2>
                      <p className="mt-1 text-xs text-slate-400">Current month by category</p>
                    </div>
                    <button
                      onClick={() => setPage('Transactions')}
                      className="text-xs font-medium text-rose-400 hover:text-rose-300"
                    >
                      Details <ChevronRight size={13} className="inline" />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {categorySpend.map(([name, amount, color]) => (
                      <div key={name}>
                        <div className="mb-2 flex justify-between text-xs">
                          <span className="text-slate-200">{name}</span>
                          <span className="text-slate-400">{money(amount)}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-rose-950/60">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.min(100, (amount / Math.max(t.monthExpenses, 1)) * 100)}%`,
                              background: color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-white">Recent transactions</h2>
                      <p className="mt-1 text-xs text-slate-400">Latest money movements</p>
                    </div>
                    <button
                      onClick={() => setPage('Transactions')}
                      className="text-xs font-medium text-rose-400 hover:text-rose-300"
                    >
                      View all <ChevronRight size={13} className="inline" />
                    </button>
                  </div>
                  <TransactionList
                    items={data.transactions.slice(0, 5)}
                    onEdit={(x) => {
                      setEditTx(x);
                      setModal('transaction');
                    }}
                    onDelete={removeTransaction}
                  />
                </div>

                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-white">Coming up</h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Next 30d recurring: {money(upcomingTotals.next30Total)} ({upcomingTotals.next30Count})
                      </p>
                    </div>
                    <CalendarDays size={17} className="text-rose-400" />
                  </div>
                  <Upcoming />
                </div>
              </section>
            </div>
          )}

          {/* TRANSACTIONS PAGE */}
          {page === 'Transactions' && (
            <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <Stat icon={ArrowDownLeft} label="Income" value={money(t.monthIncome)} sub="This month" color="rose" />
                <Stat icon={ArrowUpRight} label="Expenses" value={money(t.monthExpenses)} sub="This month" color="crimson" />
                <Stat icon={Wallet} label="Remaining budget" value={money(t.remaining)} sub="Monthly cap" color="ghost" />
              </div>

              <div className="carnival-card rounded-[26px] p-5">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-semibold text-white">All transactions</h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Edit or remove any ledger entry; balances recalculate automatically.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditTx(null);
                      setModal('transaction');
                    }}
                    className="btn btn-primary flex items-center justify-center gap-2 text-xs"
                  >
                    <Plus size={15} /> New transaction
                  </button>
                </div>

                <div className="mb-4 flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Search size={15} className="absolute left-3 top-3 text-slate-400" />
                    <input
                      className="input pl-9"
                      placeholder="Search transactions..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                  <select
                    className="input sm:w-48"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option>All</option>
                    <option>expense</option>
                    <option>income</option>
                    {categories.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <TransactionList
                  items={data.transactions.filter(
                    (x) =>
                      (x.title.toLowerCase().includes(query.toLowerCase()) ||
                        x.category.toLowerCase().includes(query.toLowerCase())) &&
                      (filter === 'All' || x.type === filter || x.category === filter)
                  )}
                  onEdit={(x) => {
                    setEditTx(x);
                    setModal('transaction');
                  }}
                  onDelete={removeTransaction}
                />
              </div>
            </div>
          )}

          {/* SAVINGS PAGE */}
          {page === 'Savings' && (
            <div className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="carnival-card rounded-[26px] p-6">
                  <p className="text-xs text-slate-400">Expected next income</p>
                  <p className="mt-2 text-3xl font-bold text-white">₹12,000</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-rose-300/80">
                    <CalendarDays size={14} /> 5 December 2026 · Reminder only (not booked yet)
                  </div>
                </div>
                <div className="carnival-card rounded-[26px] p-6">
                  <p className="text-xs text-slate-400">Savings goals progress</p>
                  <div className="mt-2 flex items-end gap-2">
                    <p className="text-3xl font-bold text-white">
                      {money(data.goals.reduce((s, g) => s + g.saved, 0))}
                    </p>
                    <span className="mb-1 text-xs text-slate-400">
                      of {money(data.goals.reduce((s, g) => s + g.target, 0))}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    Planned goals stay separated from actual expense transactions.
                  </p>
                </div>
              </div>

              <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-white">Your savings goals</h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Birthday fund, emergency reserve, and custom targets.
                    </p>
                  </div>
                  <button
                    onClick={() => setModal('goal')}
                    className="btn btn-primary flex items-center gap-2 text-xs"
                  >
                    <Plus size={15} /> Add goal
                  </button>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {data.goals.map((g) => (
                    <div
                      key={g.id}
                      className="rounded-2xl border border-rose-900/30 bg-black/35 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="pill">{g.kind}</span>
                        <span className="text-[11px] text-slate-400">
                          Due{' '}
                          {new Date(g.due + 'T00:00:00').toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-4">
                        <Ring value={g.saved} total={g.target} size={78} />
                        <div>
                          <h3 className="font-semibold text-white">{g.name}</h3>
                          <p className="mt-1 text-sm text-slate-300">
                            {money(g.saved)}{' '}
                            <span className="text-slate-500">/ {money(g.target)}</span>
                          </p>
                          <button
                            onClick={() => {
                              const v = prompt(`Add contribution to ${g.name} (₹):`, '100');
                              if (v && Number(v) > 0) {
                                setData((d) => ({
                                  ...d,
                                  goals: d.goals.map((x) =>
                                    x.id === g.id ? { ...x, saved: x.saved + Number(v) } : x
                                  ),
                                }));
                                notifyAction(`Added ₹${Number(v)} to ${g.name}.`);
                              }
                            }}
                            className="mt-2 text-xs font-semibold text-rose-400 hover:text-rose-300"
                          >
                            + Add contribution
                          </button>
                        </div>
                      </div>
                      <div className="mt-4 h-1.5 rounded-full bg-rose-950/60">
                        <div
                          className="h-full rounded-full bg-rose-500"
                          style={{ width: `${Math.min(100, (g.saved / Math.max(1, g.target)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                <h2 className="font-semibold text-white">Planned allocations vs actual expenses</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Planned reserves are earmarked targets—never mixed into actual expense totals unless recorded.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <Allocation name="SIP reserve" amount="₹2,000" date="26 Nov" />
                  <Allocation name="Birthday fund" amount="₹600" date="30 Nov" />
                  <Allocation name="Emergency reserve" amount="₹500" date="5 Dec" />
                </div>
              </div>
            </div>
          )}

          {/* KITCHEN & SMART MEAL SUGGESTIONS PAGE */}
          {page === 'Kitchen' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-4">
                <Stat
                  icon={Package}
                  label="Ingredients"
                  value={String(data.ingredients.length)}
                  sub="In kitchen inventory"
                  color="rose"
                />
                <Stat
                  icon={AlertTriangle}
                  label="Low stock"
                  value={String(lowStockIngredients.length)}
                  sub="Needs restock check"
                  color="crimson"
                />
                <Stat
                  icon={Clock3}
                  label="Expiring soon"
                  value={String(expiringIngredients.length)}
                  sub="Within 5 days"
                  color="ghost"
                />
                <Stat
                  icon={ShoppingBasket}
                  label="Shopping list"
                  value={`${shoppingList.length} items`}
                  sub="To purchase"
                  color="rose"
                />
              </div>

              {/* Smart Meal Suggestions + Cooked Meal Deduction */}
              <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ChefHat size={20} className="text-rose-400" />
                      <div>
                        <h2 className="font-semibold text-white">AI-Style Kitchen Assistant</h2>
                        <p className="text-xs text-slate-400">
                          Avoids recently cooked meals for {mealPrefs.repetitionWindowDays} days · Matches stock & quantities
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setMealRotation((r) => r + 1);
                        setMealFeedback(null);
                        triggerBatSwarm(3, false);
                      }}
                      className="btn btn-quiet flex items-center gap-1.5 text-xs"
                    >
                      <RotateCcw size={13} /> Suggest Another Meal
                    </button>
                  </div>

                  {/* Meal Preferences Controls */}
                  <div className="mb-4 grid gap-2 rounded-2xl border border-rose-900/30 bg-black/35 p-3.5 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                        Meal Slot
                      </label>
                      <select
                        className="input py-1.5 text-xs"
                        value={mealPrefs.mealSlot}
                        onChange={(e) =>
                          setData((d) => ({
                            ...d,
                            mealPreferences: {
                              ...mealPrefs,
                              mealSlot: e.target.value as MealPreferences['mealSlot'],
                            },
                          }))
                        }
                      >
                        <option>Any</option>
                        <option>Breakfast</option>
                        <option>Lunch</option>
                        <option>Dinner</option>
                        <option>Snack</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                        Cuisine / Style
                      </label>
                      <select
                        className="input py-1.5 text-xs"
                        value={mealPrefs.cuisineStyle}
                        onChange={(e) =>
                          setData((d) => ({
                            ...d,
                            mealPreferences: {
                              ...mealPrefs,
                              cuisineStyle: e.target.value as MealPreferences['cuisineStyle'],
                            },
                          }))
                        }
                      >
                        <option>Any</option>
                        <option>Indian / Street</option>
                        <option>Quick Pantry</option>
                        <option>Comfort Bowl</option>
                        <option>Light & Savoury</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                        Repeat Avoidance
                      </label>
                      <select
                        className="input py-1.5 text-xs"
                        value={String(mealPrefs.repetitionWindowDays)}
                        onChange={(e) =>
                          setData((d) => ({
                            ...d,
                            mealPreferences: {
                              ...mealPrefs,
                              repetitionWindowDays: Number(e.target.value) as 7 | 15 | 30,
                            },
                          }))
                        }
                      >
                        <option value="7">7 days</option>
                        <option value="15">15 days</option>
                        <option value="30">30 days</option>
                      </select>
                    </div>
                  </div>

                  {mealFeedback && (
                    <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-100">
                      {mealFeedback}
                    </div>
                  )}

                  {currentMealEval ? (
                    <div className="rounded-2xl border border-rose-800/40 bg-gradient-to-br from-[#230b12] via-[#150c12] to-[#0e0d12] p-5">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="pill border-rose-500/30 text-rose-200">
                            {currentMealEval.recipe.mealSlot} · {currentMealEval.recipe.cuisineStyle}
                          </span>
                          {currentMealEval.canCookCore ? (
                            <span className="rounded-full bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 border border-emerald-500/30">
                              Ready with stock
                            </span>
                          ) : (
                            <span className="rounded-full bg-amber-950/60 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300 border border-amber-500/30">
                              Missing core items
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-medium text-rose-300">
                          Est. {currentMealEval.recipe.estimatedCostLabel} · Prep {currentMealEval.recipe.prepTime} · Cook {currentMealEval.recipe.cookTime}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white">{currentMealEval.recipe.name}</h3>
                      <p className="mt-1.5 text-xs leading-5 text-slate-300">
                        {currentMealEval.recipe.description}
                      </p>

                      {currentMealEval.recentlyCookedDaysAgo !== null && (
                        <p className="mt-2 text-[11px] text-amber-300/90">
                          Note: You cooked this {currentMealEval.recentlyCookedDaysAgo === 0 ? 'today' : `${currentMealEval.recentlyCookedDaysAgo} day(s) ago`}; shown because other options are rotated or filtered.
                        </p>
                      )}

                      {/* Ingredients & Stock Breakdown */}
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-white/[0.07] bg-black/30 p-3">
                          <p className="mb-2 text-[11px] font-semibold text-rose-200">
                            Ingredients & Stock Deduction
                          </p>
                          <ul className="space-y-1 text-xs text-slate-300">
                            {currentMealEval.consumedIngredients.map((c, idx) => (
                              <li key={idx} className="flex justify-between gap-2">
                                <span>{c.name}</span>
                                <span className="text-rose-300/90">{c.quantityDisplay}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-white/[0.07] bg-black/30 p-3">
                          <p className="mb-2 text-[11px] font-semibold text-amber-200">
                            Missing Items (Required vs Optional)
                          </p>
                          {!currentMealEval.missingRequired.length &&
                          !currentMealEval.missingOptional.length ? (
                            <p className="text-xs text-emerald-300/90">
                              All listed ingredients are available in your pantry.
                            </p>
                          ) : (
                            <div className="space-y-2 text-xs">
                              {currentMealEval.missingRequired.map((m, i) => (
                                <div key={i} className="flex items-center justify-between text-rose-300">
                                  <span>
                                    {m.name} ({m.quantityDisplay}) <em className="not-italic text-[10px]">[Required]</em>
                                  </span>
                                  <button
                                    onClick={() => {
                                      addShoppingItem(m.name);
                                      notifyAction(`Added ${m.name} to shopping list.`, false);
                                    }}
                                    className="text-[10px] underline hover:text-white"
                                  >
                                    + Buy
                                  </button>
                                </div>
                              ))}
                              {currentMealEval.missingOptional.map((m, i) => (
                                <div key={i} className="flex items-center justify-between text-slate-400">
                                  <span>
                                    {m.name} <em className="not-italic text-[10px]">(Optional)</em>
                                  </span>
                                  <button
                                    onClick={() => {
                                      addShoppingItem(m.name);
                                      notifyAction(`Added ${m.name} to shopping list.`, false);
                                    }}
                                    className="text-[10px] text-rose-300 hover:underline"
                                  >
                                    + Buy
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Step-by-step Instructions */}
                      <div className="mt-4 rounded-xl bg-black/40 p-4">
                        <p className="mb-2 text-xs font-semibold text-rose-300">
                          Step-by-step cooking instructions
                        </p>
                        <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-5 text-slate-200">
                          {currentMealEval.recipe.steps.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ol>
                      </div>

                      {/* Cook Confirmation & Optional Expense */}
                      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-rose-500/25 bg-rose-950/20 p-3.5 sm:flex-row sm:items-center">
                        <div className="flex-1">
                          <label className="mb-1 block text-[10px] text-slate-300">
                            Optional actual purchase spend (₹) — only recorded if entered
                          </label>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            placeholder={`Est. ${currentMealEval.recipe.estimatedCostLabel}`}
                            value={actualCookExpenseInput}
                            onChange={(e) => setActualCookExpenseInput(e.target.value)}
                            className="input py-1.5 text-xs"
                          />
                        </div>
                        <button
                          onClick={handleCookThisMeal}
                          className="btn btn-primary flex items-center justify-center gap-2 text-xs sm:mt-4"
                        >
                          <Utensils size={15} /> I&apos;ve Cooked This
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-6 text-center text-xs text-slate-400">
                      Add ingredients to your kitchen inventory to generate tailored recipes.
                    </div>
                  )}
                </div>

                {/* Right Column: Cooked Meal Log & Shopping List */}
                <div className="space-y-5">
                  <div className="carnival-card rounded-[26px] p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <Utensils size={17} className="text-rose-400" />
                      <h2 className="font-semibold text-white">Cooked Meal History</h2>
                    </div>
                    {(data.cookedMeals || []).length ? (
                      <div className="max-h-52 space-y-2.5 overflow-y-auto pr-1 scrollbar">
                        {(data.cookedMeals || []).slice(0, 8).map((cm) => (
                          <div
                            key={cm.id}
                            className="rounded-xl border border-white/[0.06] bg-black/35 p-3 text-xs"
                          >
                            <div className="flex items-center justify-between font-medium text-rose-100">
                              <span>{cm.recipeName}</span>
                              <span className="text-[10px] text-slate-400">{cm.dateKey}</span>
                            </div>
                            {cm.consumedSummary.length > 0 && (
                              <p className="mt-1 text-[10px] text-slate-400">
                                Deducted: {cm.consumedSummary.join(' · ')}
                              </p>
                            )}
                            {cm.loggedExpenseAmount && (
                              <p className="mt-0.5 text-[10px] text-rose-300">
                                Expense logged: {money(cm.loggedExpenseAmount)}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="py-5 text-center text-xs text-slate-500">
                        No cooked meals recorded yet. Viewing a recipe does not deduct stock.
                      </p>
                    )}
                  </div>

                  <div className="carnival-card rounded-[26px] p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <ShoppingBasket size={17} className="text-rose-400" />
                      <h2 className="font-semibold text-white">Shopping List</h2>
                    </div>
                    <ShoppingListBox
                      items={shoppingList}
                      onAdd={addShoppingItem}
                      onRemove={removeShoppingItem}
                    />
                  </div>
                </div>
              </div>

              {/* Kitchen Inventory Management */}
              <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-semibold text-white">Kitchen Inventory</h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Track quantities, units, low stock alerts, expiry dates, and purchased vs consumed counts.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditIngredient(null);
                      setModal('ingredient');
                    }}
                    className="btn btn-primary flex items-center justify-center gap-2 text-xs"
                  >
                    <Plus size={15} /> Add ingredient
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {data.ingredients.map((i) => {
                    const isLow = lowStockIngredients.some((x) => x.id === i.id);
                    const isExpiring = expiringIngredients.some((x) => x.id === i.id);
                    return (
                      <div
                        key={i.id}
                        className={`rounded-2xl border p-3.5 transition ${
                          isExpiring
                            ? 'border-amber-500/45 bg-amber-950/15 cracked-glass-overlay'
                            : isLow
                            ? 'border-rose-500/40 bg-rose-950/15 cracked-glass-overlay'
                            : 'border-white/[0.07] bg-black/35'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-600/15 text-rose-400">
                              <Package size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white">{i.name}</p>
                              <p className="text-[11px] text-slate-300">
                                {i.quantity} · <span className="text-slate-400">{i.group}</span>
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            {isLow && (
                              <span className="rounded-full bg-rose-600/25 px-2 py-0.5 text-[9px] font-semibold text-rose-300">
                                Low stock
                              </span>
                            )}
                            {i.expiry && (
                              <span
                                className={`rounded-full px-2 py-0.5 text-[9px] ${
                                  isExpiring
                                    ? 'bg-amber-600/25 text-amber-200 font-semibold'
                                    : 'bg-white/5 text-slate-400'
                                }`}
                              >
                                Exp: {i.expiry}
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="mt-2 text-[10px] text-slate-500">
                          Purchased: {i.purchasedCount ?? 0} · Consumed: {i.consumedCount ?? 0}
                        </p>

                        <div className="mt-3 flex gap-1.5">
                          <button
                            onClick={() => {
                              setEditIngredient(i);
                              setModal('ingredient');
                            }}
                            className="btn btn-quiet flex flex-1 items-center justify-center gap-1 py-1.5 text-[11px]"
                          >
                            <Pencil size={12} /> Edit
                          </button>
                          <button
                            onClick={() => {
                              const current = parseFloat(i.quantity.replace(',', '.'));
                              const unit = i.quantity.replace(/^\s*[\d.]+\s*/, '').trim();
                              const used = window.prompt(
                                `How much ${i.name} did you use? Enter a number${unit ? ` (${unit})` : ''}`,
                                '1'
                              );
                              if (used === null) return;
                              const n = Number(used);
                              if (!Number.isFinite(n) || n <= 0) {
                                alert('Enter a valid amount greater than zero.');
                                return;
                              }
                              if (!Number.isFinite(current)) {
                                alert('Please use Edit first to set a numeric quantity.');
                                return;
                              }
                              const left = Math.max(0, Number((current - n).toFixed(2)));
                              const updated = left === 0 ? `0${unit ? ' ' + unit : ''}` : `${left}${unit ? ' ' + unit : ''}`;
                              setData((d) => ({
                                ...d,
                                ingredients: d.ingredients.map((x) =>
                                  x.id === i.id
                                    ? { ...x, quantity: updated, consumedCount: (x.consumedCount ?? 0) + 1 }
                                    : x
                                ),
                              }));
                              notifyAction(`Used ${n} ${unit} of ${i.name}.`, false);
                            }}
                            className="btn btn-quiet flex flex-1 items-center justify-center gap-1 py-1.5 text-[11px] text-rose-200"
                          >
                            <Check size={12} /> Use
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Remove ${i.name} from inventory?`)) {
                                setData((d) => ({
                                  ...d,
                                  ingredients: d.ingredients.filter((x) => x.id !== i.id),
                                }));
                              }
                            }}
                            title="Delete ingredient"
                            className="rounded-lg px-2 text-slate-500 hover:bg-rose-950/50 hover:text-rose-300"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* INTERACTIVE CALENDAR & RECURRING PAYMENTS PAGE */}
          {page === 'Calendar' && (
            <div className="space-y-5">
              <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
                {/* Month Grid with Hover & Tap/Click Day Inspector */}
                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-semibold text-white">{monthLabel}</h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Hover (desktop) or tap/click any date to inspect events & recurring payments.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
                        }
                        className="btn btn-quiet px-3"
                        aria-label="Previous month"
                      >
                        ‹
                      </button>
                      <button
                        onClick={() => {
                          const now = new Date();
                          setCalendarMonth(new Date(now.getFullYear(), now.getMonth(), 1));
                          setSelectedDateKey(formatLocalDateKey(now));
                        }}
                        className="btn btn-quiet text-xs"
                      >
                        Today
                      </button>
                      <button
                        onClick={() =>
                          setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
                        }
                        className="btn btn-quiet px-3"
                        aria-label="Next month"
                      >
                        ›
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-rose-200/60">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((x) => (
                      <div key={x} className="py-2">
                        {x}
                      </div>
                    ))}

                    {calendarCells().map((d, i) => {
                      if (!d) return <div key={`blank-${i}`} className="py-3" />;
                      const key = dateKey(d);
                      const isToday = key === todayKey;
                      const isSelected = key === selectedDateKey;
                      const dayItems = getItemsForDate(key);
                      const hasEvent = dayItems.length > 0;

                      return (
                        <button
                          key={key}
                          type="button"
                          onMouseEnter={() => setHoveredDateKey(key)}
                          onMouseLeave={() => setHoveredDateKey(null)}
                          onClick={() => {
                            setSelectedDateKey(key);
                            if (hasEvent) triggerBatSwarm(3, false);
                          }}
                          className={`group relative flex flex-col items-center justify-center rounded-xl py-3 text-xs transition ${
                            isToday
                              ? 'bg-rose-600 font-bold text-white shadow-[0_0_16px_rgba(225,29,72,0.5)]'
                              : isSelected
                              ? 'border border-rose-400/70 bg-rose-950/50 text-white'
                              : hasEvent
                              ? 'border border-rose-500/30 bg-rose-950/25 text-rose-100 hover:border-rose-400'
                              : 'text-slate-300 hover:bg-white/5'
                          }`}
                        >
                          <span>{d}</span>
                          {hasEvent && (
                            <span className="mt-1 flex items-center gap-0.5">
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isToday ? 'bg-white' : 'bg-rose-400'
                                }`}
                              />
                              {dayItems.length > 1 && (
                                <span className="text-[9px] text-rose-300">+{dayItems.length - 1}</span>
                              )}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-4 text-[11px] text-slate-400">
                    <span>
                      <i className="mr-1.5 inline-block h-2 w-2 rounded-full bg-rose-600" />
                      Today
                    </span>
                    <span>
                      <i className="mr-1.5 inline-block h-2 w-2 rounded-full bg-rose-400" />
                      Scheduled event or recurring payment
                    </span>
                  </div>
                </div>

                {/* Live Day Detail Card (Hover / Click / Tap) */}
                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between border-b border-rose-900/30 pb-3">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-rose-400">
                        {hoveredDateKey ? 'Hovering Date' : 'Selected Date'}
                      </span>
                      <h3 className="text-lg font-bold text-white">
                        {new Date(`${activeInspectionKey}T00:00:00`).toLocaleDateString('en-IN', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </h3>
                    </div>
                    <button
                      onClick={() => {
                        setEventDate(activeInspectionKey);
                        setShowEventForm(true);
                      }}
                      className="btn btn-quiet py-1.5 text-[11px]"
                    >
                      + Event on day
                    </button>
                  </div>

                  {inspectedDayItems.length ? (
                    <div className="space-y-3">
                      {inspectedDayItems.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-rose-500/25 bg-black/40 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-rose-50">{item.title}</p>
                            <span className="pill text-[10px]">
                              {item.recurring ? 'Recurring' : item.kind}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-300">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-white/[0.06] bg-black/25 p-6 text-center text-xs text-slate-400">
                      No scheduled payments or personal events on this date.
                    </div>
                  )}
                </div>
              </div>

              {/* Add Personal Event + Recurring Payment Creator */}
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-white">Personal Events & Reminders</h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Birthdays, expected income, and personal milestones.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowEventForm((v) => !v)}
                      className="btn btn-primary flex items-center gap-1.5 text-xs"
                    >
                      <Plus size={14} /> Add event
                    </button>
                  </div>

                  {showEventForm && (
                    <div className="mb-5 space-y-3 rounded-2xl border border-rose-900/40 bg-black/45 p-4">
                      <input
                        className="input"
                        placeholder="Event title (e.g. Exam, Birthday, Expected income)"
                        value={eventTitle}
                        onChange={(e) => setEventTitle(e.target.value)}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          className="input"
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                        />
                        <select
                          className="input"
                          value={eventKind}
                          onChange={(e) => setEventKind(e.target.value as CalendarEvent['kind'])}
                        >
                          <option value="event">Personal event</option>
                          <option value="birthday">Birthday</option>
                          <option value="bill">Bill reminder</option>
                          <option value="income">Expected income</option>
                        </select>
                      </div>
                      <input
                        className="input"
                        placeholder="Notes (optional)"
                        value={eventDetail}
                        onChange={(e) => setEventDetail(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowEventForm(false)}
                          className="btn btn-quiet flex-1 text-xs"
                        >
                          Cancel
                        </button>
                        <button onClick={saveCalendarEvent} className="btn btn-primary flex-1 text-xs">
                          Save event
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    {monthEvents.length ? (
                      monthEvents
                        .sort((a, b) => a.date.localeCompare(b.date))
                        .map((e) => (
                          <div
                            key={e.id}
                            onClick={() => setSelectedDateKey(e.date)}
                            className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.05] bg-black/25 px-3 py-2.5 hover:border-rose-500/30"
                          >
                            <div className="w-[58px] rounded-xl bg-rose-600/20 px-2 py-2 text-center text-[10px] font-bold text-rose-300">
                              {new Date(`${e.date}T00:00:00`)
                                .toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
                                .toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-white">{e.title}</p>
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                {e.detail || e.kind}
                              </p>
                            </div>
                            <button
                              onClick={(ev) => {
                                ev.stopPropagation();
                                deleteCalendarEvent(e.id);
                              }}
                              className="rounded-lg p-2 text-slate-500 hover:bg-rose-950/50 hover:text-rose-300"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))
                    ) : (
                      <p className="py-5 text-center text-xs text-slate-500">
                        No personal events in {monthLabel}.
                      </p>
                    )}
                  </div>
                </div>

                {/* Recurring Payments Manager */}
                <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-white">Recurring Payments & SIPs</h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Upcoming total: {money(upcomingTotals.allScheduledTotal)} · Local simulation only
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        if (showRecurringForm) {
                          resetRecurringForm();
                        } else {
                          resetRecurringForm();
                          setShowRecurringForm(true);
                        }
                      }}
                      className="btn btn-primary flex items-center gap-1.5 text-xs"
                    >
                      <Plus size={14} /> {showRecurringForm ? 'Close' : 'Add payment'}
                    </button>
                  </div>

                  {showRecurringForm && (
                    <div className="mb-5 space-y-3 rounded-2xl border border-rose-900/40 bg-black/45 p-4">
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          className="input"
                          placeholder="Payment name (e.g. Netflix)"
                          value={recName}
                          onChange={(e) => setRecName(e.target.value)}
                        />
                        <input
                          className="input"
                          type="number"
                          min="1"
                          placeholder="Amount ₹ (e.g. 199)"
                          value={recAmount}
                          onChange={(e) => setRecAmount(e.target.value)}
                        />
                      </div>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <div>
                          <label className="mb-1 block text-[10px] text-slate-400">Category</label>
                          <input
                            className="input py-2 text-xs"
                            value={recCategory}
                            onChange={(e) => setRecCategory(e.target.value)}
                            placeholder="Subscription"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[10px] text-slate-400">Account</label>
                          <select
                            className="input py-2 text-xs"
                            value={recAccount}
                            onChange={(e) => setRecAccount(e.target.value as 'bank' | 'cash')}
                          >
                            <option value="bank">Bank</option>
                            <option value="cash">Cash</option>
                          </select>
                        </div>
                        <div>
                          <label className="mb-1 block text-[10px] text-slate-400">Type</label>
                          <select
                            className="input py-2 text-xs"
                            value={recKind}
                            onChange={(e) => setRecKind(e.target.value as RecurringPayment['kind'])}
                          >
                            <option value="subscription">Subscription</option>
                            <option value="sip">SIP</option>
                            <option value="recharge">Recharge</option>
                            <option value="bill">Bill</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[10px] text-slate-400">
                            First deduction date
                          </label>
                          <input
                            className="input py-2 text-xs"
                            type="date"
                            value={recStartDate}
                            onChange={(e) => setRecStartDate(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[10px] text-slate-400">Frequency</label>
                          <select
                            className="input py-2 text-xs"
                            value={recFrequency}
                            onChange={(e) => setRecFrequency(e.target.value as RecurringFrequency)}
                          >
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                            <option value="yearly">Yearly</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[10px] text-slate-400">Duration</label>
                          <select
                            className="input py-2 text-xs"
                            value={recDurationType}
                            onChange={(e) =>
                              setRecDurationType(e.target.value as RecurringDurationType)
                            }
                          >
                            <option value="never">Never (ongoing)</option>
                            <option value="until_date">Until a selected date</option>
                            <option value="occurrences">Number of occurrences</option>
                          </select>
                        </div>

                        {recDurationType === 'until_date' && (
                          <div>
                            <label className="mb-1 block text-[10px] text-slate-400">End date</label>
                            <input
                              className="input py-2 text-xs"
                              type="date"
                              value={recEndDate}
                              onChange={(e) => setRecEndDate(e.target.value)}
                            />
                          </div>
                        )}

                        {recDurationType === 'occurrences' && (
                          <div>
                            <label className="mb-1 block text-[10px] text-slate-400">
                              Occurrences count
                            </label>
                            <input
                              className="input py-2 text-xs"
                              type="number"
                              min="1"
                              value={recMaxOccurrences}
                              onChange={(e) => setRecMaxOccurrences(e.target.value)}
                            />
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                        <span className="text-xs text-slate-200">Automatic local recording</span>
                        <button
                          type="button"
                          onClick={() => setRecAutoDeduct((v) => !v)}
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                            recAutoDeduct
                              ? 'bg-rose-600 text-white'
                              : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {recAutoDeduct ? 'On (Simulated)' : 'Off (Reminder)'}
                        </button>
                      </div>

                      <p className="text-[10px] leading-4 text-rose-200/75">
                        Simulates deductions in PennyWise&apos;s local transaction ledger only—never debits your bank or pays external providers.
                      </p>

                      <div className="flex gap-2">
                        <button
                          onClick={resetRecurringForm}
                          className="btn btn-quiet flex-1 text-xs"
                        >
                          Cancel
                        </button>
                        <button onClick={saveRecurring} className="btn btn-primary flex-1 text-xs">
                          {editingRecurringId ? 'Update payment' : 'Save recurring payment'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Active Recurring Payments */}
                  <div className="space-y-2.5">
                    {activeRecurring.map((p) => {
                      const nextDate = getNextOccurrenceDate(p, todayKey);
                      return (
                        <div
                          key={p.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-black/30 px-3.5 py-3"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <Clock3 size={14} className="text-rose-400 shrink-0" />
                              <p className="truncate text-xs font-semibold text-white">{p.name}</p>
                              <span className="pill text-[9px] capitalize">{p.frequency}</span>
                            </div>
                            <p className="mt-1 text-[10px] text-slate-400">
                              {p.category} · {p.account} · Next: {nextDate || 'None upcoming'} ·{' '}
                              {p.autoDeduct ? 'Auto On' : 'Auto Off'}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-rose-200">{money(p.amount)}</span>
                            <button
                              onClick={() => toggleRecurring(p.id)}
                              title={p.active ? 'Pause' : 'Resume'}
                              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:text-white"
                            >
                              {p.active ? <Pause size={12} /> : <Play size={12} />}
                            </button>
                            <button
                              onClick={() => startEditingRecurring(p)}
                              title="Edit recurring payment"
                              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:text-white"
                            >
                              <Pencil size={12} />
                            </button>
                            <button
                              onClick={() => deleteRecurring(p.id)}
                              title="Delete recurring payment"
                              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-400 hover:text-rose-300"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {!activeRecurring.length && (
                      <p className="py-4 text-center text-xs text-slate-500">
                        No active recurring payments.
                      </p>
                    )}
                  </div>

                  {/* Completed Subscriptions / Schedules */}
                  {completedRecurring.length > 0 && (
                    <div className="mt-5 border-t border-rose-900/30 pt-4">
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Completed Schedules ({completedRecurring.length})
                      </p>
                      <div className="space-y-2">
                        {completedRecurring.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between rounded-xl border border-white/5 bg-black/20 px-3 py-2 text-xs text-slate-400"
                          >
                            <span>
                              {p.name} ({money(p.amount)})
                            </span>
                            <button
                              onClick={() => deleteRecurring(p.id)}
                              className="text-[10px] text-rose-400 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Scheduled Occurrences List for Current Month */}
              <div className="carnival-card rounded-[26px] p-5 sm:p-6">
                <h2 className="mb-4 font-semibold text-white">Scheduled in {monthLabel}</h2>
                <div className="space-y-2.5">
                  {[
                    ...recurringOccurrences.map((r) => ({ ...r, recurring: true as const })),
                    ...monthEvents.map((e) => ({
                      id: e.id,
                      title: e.title,
                      date: e.date,
                      detail: e.detail || e.kind,
                      kind: e.kind,
                      recurring: false as const,
                    })),
                  ]
                    .sort((a, b) => a.date.localeCompare(b.date))
                    .map((item) => (
                      <div
                        key={`${item.id}-${item.date}`}
                        onClick={() => setSelectedDateKey(item.date)}
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.05] bg-black/25 px-3 py-2.5 hover:border-rose-500/30"
                      >
                        <div className="w-[58px] rounded-xl bg-rose-950/60 px-2 py-2 text-center text-[10px] font-bold text-rose-300">
                          {new Date(`${item.date}T00:00:00`)
                            .toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
                            .toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-white">{item.title}</p>
                          <p className="mt-0.5 text-[11px] text-slate-400">{item.detail}</p>
                        </div>
                        {item.recurring && <span className="pill text-[10px]">Recurring</span>}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* AI ASSISTANT PAGE */}
          {page === 'AI Assistant' && (
            <div className="mx-auto max-w-4xl">
              <div className="carnival-card flex h-[min(690px,calc(100vh-190px))] min-h-[480px] flex-col overflow-hidden rounded-[26px]">
                <div className="flex items-center gap-3 border-b border-rose-900/30 p-4 sm:p-5">
                  <div className="green-gradient flex h-10 w-10 items-center justify-center rounded-2xl">
                    <Sparkles size={19} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">PennyWise Carnival Oracle</p>
                    <p className="text-[11px] text-slate-400">
                      100% local rules · no paid API keys required
                    </p>
                  </div>
                  <span className="pill">
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-rose-500" />
                    Free Local Mode
                  </span>
                </div>

                <div className="scrollbar flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
                  {chat.map((m, i) => (
                    <div
                      key={i}
                      className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}
                    >
                      {m.role === 'assistant' && (
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-600/20 text-rose-400">
                          <Skull size={15} />
                        </div>
                      )}
                      <div
                        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                          m.role === 'user'
                            ? 'bg-rose-900/50 text-rose-50 border border-rose-500/30'
                            : 'border border-white/[0.08] bg-black/45 text-slate-200'
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {busy && (
                    <div className="flex items-center gap-3 text-xs text-rose-300">
                      <div className="h-2 w-2 animate-ping rounded-full bg-rose-500" />
                      Consulting the midnight ledger…
                    </div>
                  )}
                </div>

                <div className="border-t border-rose-900/30 p-3 sm:p-4">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {[
                      'Can I afford ₹150 for dinner?',
                      'What can I cook with sattu and onion?',
                      'How much budget do I have left?',
                    ].map((x) => (
                      <button
                        key={x}
                        onClick={() => setMessage(x)}
                        className="pill hover:border-rose-400/50 hover:text-white"
                      >
                        {x}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                      placeholder="Ask about affordability, budget, or recipes…"
                      className="input flex-1"
                    />
                    <button
                      onClick={sendChat}
                      disabled={busy || !message.trim()}
                      className="btn btn-primary flex h-11 w-11 items-center justify-center p-0 disabled:opacity-40"
                    >
                      <Send size={17} />
                    </button>
                  </div>
                  <p className="mt-2 text-center text-[10px] text-slate-500">
                    Guidance only—no external AI calls or automatic bank mutations.
                  </p>
                </div>
              </div>
            </div>
          )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-6 border-t border-rose-950/60 bg-[#08070a]/95 px-1 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl md:hidden">
        {nav.map((n) => (
          <button
            key={n.name}
            onClick={() => {
              setPage(n.name);
              triggerBatSwarm(3, false);
            }}
            className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[9px] ${
              page === n.name ? 'font-bold text-rose-400' : 'text-slate-400'
            }`}
          >
            <n.icon size={18} />
            {n.name === 'AI Assistant' ? 'Oracle' : n.name}
          </button>
        ))}
      </nav>

      {/* Modals */}
      {modal === 'transaction' && (
        <TransactionModal
          initial={editTx}
          onClose={() => {
            setModal(null);
            setEditTx(null);
          }}
          onSave={addTransaction}
        />
      )}
      {modal === 'ingredient' && (
        <IngredientModal
          initial={editIngredient}
          onClose={() => {
            setModal(null);
            setEditIngredient(null);
          }}
          onSave={saveIngredientItem}
        />
      )}
      {modal === 'goal' && (
        <GoalModal onClose={() => setModal(null)} onSave={addGoal} />
      )}
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  sub,
  color,
}: {
  icon: any;
  label: string;
  value: string;
  sub: string;
  color: string;
}) {
  const badgeStyle =
    color === 'crimson'
      ? 'text-rose-300 bg-rose-900/35 border-rose-500/30'
      : color === 'ghost'
      ? 'text-slate-200 bg-white/10 border-white/15'
      : 'text-rose-400 bg-rose-950/50 border-rose-500/25';

  return (
    <div className="carnival-card rounded-2xl p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <div className={`rounded-xl border p-2 ${badgeStyle}`}>
          <Icon size={15} />
        </div>
        <span className="text-xs text-slate-300">{label}</span>
      </div>
      <p className="text-xl font-bold text-white">{value}</p>
      <p className="mt-1 text-[11px] text-slate-400">{sub}</p>
    </div>
  );
}

function TransactionList({
  items,
  onEdit,
  onDelete,
}: {
  items: Transaction[];
  onEdit: (x: Transaction) => void;
  onDelete: (id: string) => void;
}) {
  if (!items.length) {
    return (
      <div className="py-12 text-center text-sm text-slate-400">
        No transactions match the current filter.
      </div>
    );
  }
  return (
    <div className="divide-y divide-white/[0.06]">
      {items.map((x) => (
        <div key={x.id} className="flex items-center gap-3 py-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              x.type === 'income'
                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/25'
                : 'bg-rose-950/60 text-rose-400 border border-rose-500/25'
            }`}
          >
            {x.type === 'income' ? <ArrowDownLeft size={17} /> : <ArrowUpRight size={17} />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{x.title}</p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {x.category} · {x.date} · {x.account}
            </p>
          </div>
          <p
            className={`text-sm font-semibold ${
              x.type === 'income' ? 'text-emerald-300' : 'text-rose-200'
            }`}
          >
            {x.type === 'income' ? '+' : '−'}
            {money(x.amount)}
          </p>
          <div className="flex gap-1">
            <button
              onClick={() => onEdit(x)}
              className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
            >
              <Pencil size={13} />
            </button>
            <button
              onClick={() => onDelete(x.id)}
              className="rounded-lg p-2 text-slate-400 hover:bg-rose-950/60 hover:text-rose-300"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function Upcoming() {
  return (
    <div className="space-y-3.5">
      <Event date="26 NOV" title="Union Bank SIP" detail="₹2,000 · Monthly schedule" tone="crimson" />
      <Event date="30 NOV" title="Birthday fund" detail="₹600 target · Birthday reminder" tone="rose" />
      <Event date="05 DEC" title="Expected income" detail="₹12,000 · Not received yet" tone="ghost" />
      <Event date="05 DEC" title="Emergency reserve" detail="₹500 target · Protected earmark" tone="crimson" />
    </div>
  );
}

function Event({
  date,
  title,
  detail,
  tone,
}: {
  date: string;
  title: string;
  detail: string;
  tone: string;
}) {
  const style =
    tone === 'rose'
      ? 'text-rose-200 bg-rose-900/40 border-rose-500/30'
      : tone === 'ghost'
      ? 'text-slate-200 bg-white/10 border-white/15'
      : 'text-rose-300 bg-rose-950/60 border-rose-600/30';
  return (
    <div className="flex items-center gap-3">
      <div
        className={`w-[58px] rounded-xl border px-2 py-2 text-center text-[10px] font-bold ${style}`}
      >
        {date}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-white">{title}</p>
        <p className="mt-0.5 text-[11px] text-slate-400">{detail}</p>
      </div>
      <ChevronRight size={14} className="text-slate-500" />
    </div>
  );
}

function Allocation({ name, amount, date }: { name: string; amount: string; date: string }) {
  return (
    <div className="rounded-xl border border-rose-900/30 bg-black/35 p-4">
      <p className="text-xs text-slate-400">{name}</p>
      <p className="mt-2 text-xl font-bold text-white">{amount}</p>
      <p className="mt-1 text-[10px] text-rose-300/70">Planned · {date}</p>
    </div>
  );
}

function ShoppingListBox({
  items,
  onAdd,
  onRemove,
}: {
  items: string[];
  onAdd: (v: string) => void;
  onRemove: (v: string) => void;
}) {
  const [v, setV] = useState('');
  const submit = () => {
    if (v.trim()) {
      onAdd(v.trim());
      setV('');
    }
  };
  return (
    <>
      <div className="mb-3 flex gap-2">
        <input
          value={v}
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="Add item to buy"
          className="input text-xs"
        />
        <button onClick={submit} className="btn btn-quiet">
          <Plus size={16} />
        </button>
      </div>
      {items.length ? (
        <div className="space-y-1.5">
          {items.map((x) => (
            <div
              key={x}
              className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/30 px-2.5 py-2 text-xs text-slate-200"
            >
              <ShoppingBasket size={13} className="text-rose-400" />
              <span>{x}</span>
              <button
                onClick={() => onRemove(x)}
                className="ml-auto text-slate-500 hover:text-rose-300"
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-6 text-center text-xs text-slate-500">
          Shopping list is empty. Add missing ingredients here.
        </div>
      )}
    </>
  );
}

function TransactionModal({
  initial,
  onClose,
  onSave,
}: {
  initial: Transaction | null;
  onClose: () => void;
  onSave: (x: Transaction) => void;
}) {
  const [title, setTitle] = useState(initial?.title || '');
  const [amount, setAmount] = useState(initial ? String(initial.amount) : '');
  const [type, setType] = useState<'expense' | 'income'>(initial?.type || 'expense');
  const [category, setCategory] = useState(initial?.category || 'Food and groceries');
  const [account, setAccount] = useState<'bank' | 'cash'>(initial?.account || 'bank');
  const [date, setDate] = useState(initial?.date || getTodayKey());
  const [note, setNote] = useState(initial?.note || '');
  const [suggested, setSuggested] = useState(false);

  return (
    <Modal title={initial ? 'Edit transaction' : 'Add a transaction'} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (Number(amount) > 0 && title.trim()) {
            onSave({
              id: initial?.id || crypto.randomUUID(),
              title: title.trim(),
              amount: Number(amount),
              type,
              category,
              account,
              date,
              note,
            });
          }
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`btn text-xs ${type === 'expense' ? 'btn-primary' : 'btn-quiet'}`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`btn text-xs ${type === 'income' ? 'btn-primary' : 'btn-quiet'}`}
          >
            Income
          </button>
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Description</label>
          <input
            required
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setSuggested(false);
            }}
            placeholder="e.g. Groceries, SIP, recharge"
            className="input"
          />
          {title.trim() && !suggested && (
            <button
              type="button"
              onClick={() => {
                setCategory(suggestCategory(title));
                setSuggested(true);
              }}
              className="mt-2 text-[11px] font-medium text-rose-400 hover:text-rose-300"
            >
              <Sparkles size={12} className="mr-1 inline" />
              Suggest category: {suggestCategory(title)}
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Amount (₹)</label>
            <input
              required
              min="0.01"
              step="0.01"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="input"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Date</label>
            <input
              required
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input"
          >
            {categories.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Payment account</label>
          <select
            value={account}
            onChange={(e) => setAccount(e.target.value as any)}
            className="input"
          >
            <option value="bank">Bank</option>
            <option value="cash">Cash</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Note (optional)</label>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional details"
            className="input"
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="btn btn-quiet flex-1 text-xs">
            Cancel
          </button>
          <button className="btn btn-primary flex-1 text-xs">
            {initial ? 'Save changes' : 'Save transaction'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function IngredientModal({
  initial,
  onClose,
  onSave,
}: {
  initial: Ingredient | null;
  onClose: () => void;
  onSave: (x: Ingredient) => void;
}) {
  const [name, setName] = useState(initial?.name || '');
  const [quantity, setQuantity] = useState(initial?.quantity || '');
  const [group, setGroup] = useState(initial?.group || 'Pantry');
  const [expiry, setExpiry] = useState(initial?.expiry || '');
  const [threshold, setThreshold] = useState(
    initial?.lowStockThreshold !== undefined ? String(initial.lowStockThreshold) : '1'
  );

  return (
    <Modal title={initial ? 'Edit ingredient' : 'Add ingredient'} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const numThresh = Number(threshold);
          onSave({
            id: initial?.id || crypto.randomUUID(),
            name: name.trim(),
            quantity: quantity.trim(),
            group,
            expiry: expiry || undefined,
            lowStockThreshold: Number.isFinite(numThresh) && numThresh >= 0 ? numThresh : 1,
            purchasedCount: initial ? (initial.purchasedCount ?? 0) + 1 : 1,
            consumedCount: initial?.consumedCount ?? 0,
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Ingredient name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Potatoes, Milk, Sattu"
            className="input"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Quantity & unit</label>
            <input
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g. 500 g or 6 pieces"
              className="input"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Category</label>
            <select
              className="input"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            >
              {[
                'Pantry',
                'Vegetables',
                'Dairy',
                'Bakery',
                'Protein',
                'Grains',
                'Pulses',
                'Nuts',
                'Spices',
                'Snacks',
                'Other',
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Expiry date (optional)</label>
            <input
              type="date"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Low stock alert below</label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              className="input"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onClose} className="btn btn-quiet flex-1 text-xs">
            Cancel
          </button>
          <button className="btn btn-primary flex-1 text-xs">
            {initial ? 'Save changes' : 'Add ingredient'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function GoalModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (x: any) => void;
}) {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [due, setDue] = useState('2026-12-05');
  const [kind, setKind] = useState('Savings');

  return (
    <Modal title="Create a savings goal" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({
            id: crypto.randomUUID(),
            name: name.trim(),
            target: Number(target),
            saved: 0,
            due,
            kind,
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Goal name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Travel fund, Emergency buffer"
            className="input"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Target (₹)</label>
            <input
              required
              type="number"
              min="1"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Target date</label>
            <input
              type="date"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              className="input"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Type</label>
          <select className="input" value={kind} onChange={(e) => setKind(e.target.value)}>
            {['Savings', 'Emergency', 'Occasion', 'Investment', 'Purchase', 'Other'].map(
              (x) => (
                <option key={x}>{x}</option>
              )
            )}
          </select>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onClose} className="btn btn-quiet flex-1 text-xs">
            Cancel
          </button>
          <button className="btn btn-primary flex-1 text-xs">Create goal</button>
        </div>
      </form>
    </Modal>
  );
}
