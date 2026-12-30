import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { servicesData } from '../data/servicesData';
import { createWhatsAppLink, DISPLAY_PHONE } from '../utils/whatsapp';
import {
  X,
  Volume2,
  VolumeX,
  Send,
  MessageSquare,
  Phone,
  ArrowRight,
  Sparkles,
  Move
} from 'lucide-react';

const BabyBotFace = ({ eyeOffset, isSpeaking }) => (
  <svg viewBox="0 0 64 56" className="w-12 h-11 shrink-0 drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="babyBotShell" x1="12" y1="4" x2="52" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
      <linearGradient id="babyBotScreen" x1="16" y1="14" x2="48" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#090A0F" />
      </linearGradient>
      <pattern id="ledStripes" width="4" height="2.4" patternUnits="userSpaceOnUse">
        <rect width="4" height="1.5" fill="#FFFFFF" />
        <rect y="1.5" width="4" height="0.9" fill="#FFFFFF" fillOpacity="0.25" />
      </pattern>
    </defs>

    {/* Left Floating Arm */}
    <rect x="2" y="21" width="7" height="16" rx="3.5" fill="url(#babyBotShell)" className="animate-bot-arm-left" />
    {/* Right Floating Arm */}
    <rect x="55" y="21" width="7" height="16" rx="3.5" fill="url(#babyBotShell)" className="animate-bot-arm-right" />

    {/* Cute Baby Ear Nubs */}
    <path d="M18 14 C17 5, 22 4, 25 11 Z" fill="url(#babyBotShell)" />
    <path d="M46 14 C47 5, 42 4, 39 11 Z" fill="url(#babyBotShell)" />

    {/* Rounded Baby Head Shell */}
    <rect x="11" y="9" width="42" height="39" rx="18" fill="url(#babyBotShell)" />

    {/* Glossy Dark Visor Screen */}
    <rect x="15" y="14" width="34" height="29" rx="11" fill="url(#babyBotScreen)" stroke="#0F172A" strokeWidth="1" />

    {/* Interactive Moving Eyes + Cute Wink + Happy Smile */}
    <g style={{ transform: `translate(${eyeOffset.x * 0.7}px, ${eyeOffset.y * 0.7}px)` }}>
      {/* Left Big Pixel Eye */}
      <rect x="21" y="20" width="8.5" height="9.5" rx="2.5" fill="url(#ledStripes)" />
      {/* Right Winking Pixel Eye */}
      <rect x="35" y="23.5" width="8.5" height="3.2" rx="1.6" fill="url(#ledStripes)" className="animate-bot-wink" />
      {/* Cute Smiling Pixel Mouth (pulses when speaking) */}
      <path
        d={isSpeaking ? 'M26.5 33 Q32 39.5 37.5 33 Z' : 'M27 33.5 Q32 38.5 37 33.5 Z'}
        fill="url(#ledStripes)"
      />
    </g>
  </svg>
);

export const FloatingHelperBot = ({ onNavigate }) => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [query, setQuery] = useState('');
  const [glitching, setGlitching] = useState(false);

  // Draggable position offset from bottom-left anchor
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef({
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0
  });

  // Subtle cursor-following eye/bot look when pointer moves
  useEffect(() => {
    const handlePointerMove = (e) => {
      if (dragRef.current.dragging) return;
      const nx = Math.max(-3, Math.min(3, ((e.clientX / window.innerWidth) - 0.5) * 6));
      const ny = Math.max(-3, Math.min(3, ((e.clientY / window.innerHeight) - 0.5) * 6));
      setEyeOffset({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const speak = (text) => {
    if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      utter.rate = 1.02;
      utter.pitch = 1.0;
      utter.onstart = () => setIsSpeaking(true);
      utter.onend = () => setIsSpeaking(false);
      utter.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utter);
    } catch {
      setIsSpeaking(false);
    }
  };

  const triggerGlitch = () => {
    setGlitching(true);
    setTimeout(() => setGlitching(false), 340);
  };

  const handlePointerDown = (e) => {
    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y
    };

    const onMove = (ev) => {
      if (!dragRef.current.dragging) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        dragRef.current.moved = true;
      }
      const minX = -Math.max(0, window.innerWidth - 96);
      const maxX = Math.max(0, 16);
      const minY = -Math.max(0, window.innerHeight - 160);
      const maxY = Math.max(0, 60);
      setOffset({
        x: Math.max(minX, Math.min(maxX, dragRef.current.origX + dx)),
        y: Math.max(minY, Math.min(maxY, dragRef.current.origY + dy))
      });
    };

    const onUp = () => {
      const wasMoved = dragRef.current.moved;
      dragRef.current.dragging = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (!wasMoved) {
        triggerGlitch();
        const nextOpen = !isOpen;
        setIsOpen(nextOpen);
        if (nextOpen) {
          speak(
            language === 'hi'
              ? 'नमस्ते! मैं MrTech Care असिस्टेंट हूँ। अपनी समस्या लिखें या नीचे दिए गए विकल्प चुनें।'
              : 'Hello! I am MrTech Care Assistant. Tell me your device issue or tap a quick option to find services or contact us.'
          );
        } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          setIsSpeaking(false);
        }
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const quickTopics = [
    {
      id: 'mobile',
      label: language === 'hi' ? 'फोन सॉफ्टवेयर क्रैश (₹599+)' : 'Phone Crash / Bootloop (₹599+)',
      speech: language === 'hi'
        ? 'एंड्रॉइड और आईफोन सॉफ्टवेयर क्रैश या बूटलूप रिकवरी 599 रुपये से शुरू होती है।'
        : 'Mobile software crash and bootloop recovery starts at 599 rupees. Opening Services for you.',
      action: () => onNavigate('services')
    },
    {
      id: 'laptop',
      label: language === 'hi' ? 'कंप्यूटर / SSD अपग्रेड (₹499+)' : 'Laptop / SSD Upgrade (₹499+)',
      speech: language === 'hi'
        ? 'लैपटॉप और डेस्कटॉप SSD या RAM अपग्रेड 499 रुपये से शुरू होता है।'
        : 'Laptop and desktop SSD or RAM upgrades start at 499 rupees.',
      action: () => onNavigate('services')
    },
    {
      id: 'web',
      label: language === 'hi' ? 'वेबसाइट बिल्डिंग (₹19,999+)' : 'Website Building (₹19,999+)',
      speech: language === 'hi'
        ? 'हमारी फ्लैगशिप वेबसाइट बिल्डिंग सेवा 19,999 रुपये से शुरू होती है।'
        : 'Our flagship website building service starts at 19,999 rupees.',
      action: () => onNavigate('web-dev')
    },
    {
      id: 'app',
      label: language === 'hi' ? 'मोबाइल ऐप (₹7,999+)' : 'App Development (₹7,999+)',
      speech: language === 'hi'
        ? 'मोबाइल ऐप डेवलपमेंट 7,999 रुपये से शुरू होता है।'
        : 'Cross-platform app development starts at 7,999 rupees.',
      action: () => onNavigate('app-dev')
    }
  ];

  const matchedServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return servicesData
      .filter((s) => {
        const en = s.en;
        const hi = s.hi;
        return (
          en?.title?.toLowerCase().includes(q) ||
          en?.shortDesc?.toLowerCase().includes(q) ||
          hi?.title?.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q)
        );
      })
      .slice(0, 3);
  }, [query]);

  const handleQuerySubmit = (e) => {
    e.preventDefault();
    triggerGlitch();
    if (matchedServices.length > 0) {
      const top = matchedServices[0];
      const title = (top[language] || top.en).title;
      speak(
        language === 'hi'
          ? `${title} की शुरुआती कीमत ${top.startingPrice} रुपये है।`
          : `${title} starts at ${top.startingPrice} rupees.`
      );
    } else if (query.trim()) {
      speak(
        language === 'hi'
          ? 'टीम MrTech Care से सीधे व्हाट्सएप पर बात करें।'
          : 'You can chat directly with Team MrTech Care on WhatsApp for this request.'
      );
    }
  };

  return (
    <div
      className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 select-none flex flex-col items-end"
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      {/* Assistant Popover */}
      {isOpen && (
        <div
          className={`mb-3 w-[300px] sm:w-[330px] rounded-xl bg-white/95 dark:bg-[#121216]/95 backdrop-blur-md border border-slate-200 dark:border-white/[0.1] shadow-2xl overflow-hidden ${
            glitching ? 'animate-cyber-glitch' : 'animate-fadeIn'
          }`}
        >
          {/* Header */}
          <div className="px-3.5 py-2.5 bg-slate-900 dark:bg-[#0A0A0C] border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-pulse" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                MTC Helper Bot {isSpeaking ? '• Speaking' : ''}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  const next = !isMuted;
                  setIsMuted(next);
                  if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    setIsSpeaking(false);
                  }
                }}
                className="p-1 rounded text-slate-400 hover:text-white transition-colors"
                aria-label={isMuted ? 'Unmute bot voice' : 'Mute bot voice'}
                title={isMuted ? 'Unmute voice' : 'Mute voice'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#FF5500]" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    setIsSpeaking(false);
                  }
                }}
                className="p-1 rounded text-slate-400 hover:text-white transition-colors"
                aria-label="Close assistant"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-3.5 space-y-3 text-xs">
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {language === 'hi'
                ? 'नमस्ते! डिवाइस की समस्या लिखें या नीचे से सेवा चुनें (आप मुझे स्क्रीन पर कहीं भी खींच सकते हैं):'
                : 'Hi! Type your issue or pick a service below (drag me anywhere on screen):'}
            </p>

            {/* Search Box */}
            <form onSubmit={handleQuerySubmit} className="flex items-center gap-1.5">
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  triggerGlitch();
                }}
                placeholder={language === 'hi' ? 'उदा. phone crash, SSD, website...' : 'e.g. phone crash, SSD, website...'}
                className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0A0A0C] border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#FF5500]"
              />
              <button
                type="submit"
                className="p-1.5 rounded-lg bg-[#FF5500] text-white hover:bg-[#FF661A] transition-colors"
                aria-label="Search service"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Live Matched Results */}
            {matchedServices.length > 0 && (
              <div className="space-y-1.5">
                {matchedServices.map((s) => {
                  const content = s[language] || s.en;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        triggerGlitch();
                        if (s.id === 'web-development') onNavigate('web-dev');
                        else if (s.id === 'app-development') onNavigate('app-dev');
                        else onNavigate('services');
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center justify-between p-2 rounded-lg bg-[#FF5500]/10 border border-[#FF5500]/30 hover:bg-[#FF5500]/20 text-left transition-colors"
                    >
                      <span className="font-bold text-slate-900 dark:text-white truncate pr-2">{content.title}</span>
                      <span className="font-mono font-bold text-[#FF5500] shrink-0">₹{s.startingPrice}+</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Quick Service Chips */}
            <div className="grid grid-cols-1 gap-1.5">
              {quickTopics.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    triggerGlitch();
                    speak(item.speech);
                    item.action();
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0A0A0C] border border-slate-200 dark:border-white/[0.08] hover:border-[#FF5500] text-slate-800 dark:text-slate-200 font-semibold transition-all"
                >
                  <span className="truncate">{item.label}</span>
                  <ArrowRight className="w-3 h-3 text-[#FF5500] shrink-0" />
                </button>
              ))}
            </div>

            {/* Direct Contact Row */}
            <div className="pt-2 border-t border-slate-200 dark:border-white/[0.08] flex items-center gap-2">
              <a
                href={createWhatsAppLink(
                  query.trim()
                    ? `Hello Team MrTech Care, I need help with: ${query.trim()}`
                    : 'Hello Team MrTech Care, I need assistance finding the right tech service.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+919990946044"
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-900 dark:text-white font-bold border border-slate-200 dark:border-white/[0.08] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF5500]" />
                <span>{DISPLAY_PHONE}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Draggable Bouncing Baby Bot Icon Only */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        className={`animate-bot-bob group relative flex items-center justify-center p-1.5 rounded-full bg-white/90 dark:bg-[#121216]/90 backdrop-blur-md border border-[#FF5500]/50 shadow-glow-orange hover:border-[#FF5500] cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
          glitching ? 'animate-cyber-glitch' : ''
        }`}
        aria-label="MrTech Care Helper Bot - Tap to speak or drag to move"
        title="Tap to talk & find services • Drag to move"
      >
        <BabyBotFace eyeOffset={eyeOffset} isSpeaking={isSpeaking} />
        <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white dark:border-[#121216]" />
      </button>
    </div>
  );
};
