"use client";

import React, { useState, useEffect } from "react";
import { Play, Pause, SkipForward, SkipBack, Smartphone, Volume2, Sparkles, HardDrive, Wifi, WifiOff, Disc, Activity, Layers, CheckCircle2, ChevronRight } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CaseStudyModal } from "@/components/modals/CaseStudyModal";

const TRACK_PRESETS = [
  {
    title: "Neural Resonance",
    artist: "MRJ Audio Lab",
    mood: "Deep Focus",
    bpm: 124,
    genre: "Synthetic Ambient",
    cachedOffline: true,
  },
  {
    title: "Sub-Zero Velocity",
    artist: "ExoEngine Core",
    mood: "High Energy",
    bpm: 140,
    genre: "Cyberpunk Wave",
    cachedOffline: true,
  },
  {
    title: "Acoustic Horizon",
    artist: "Vector Spatial",
    mood: "Late Night Calm",
    bpm: 88,
    genre: "Down-tempo LoFi",
    cachedOffline: false,
  },
];

export const FlagshipMRJMusic: React.FC = () => {
  const project = FLAGSHIP_PROJECTS[1]; // MRJ Music
  const [modalOpen, setModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [progress, setProgress] = useState(38);

  const currentTrack = TRACK_PRESETS[trackIndex];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 300);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleNextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % TRACK_PRESETS.length);
    setProgress(0);
  };

  const handlePrevTrack = () => {
    setTrackIndex((prev) => (prev === 0 ? TRACK_PRESETS.length - 1 : prev - 1));
    setProgress(0);
  };

  return (
    <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface-400 border-t border-white/[0.06]">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-brand-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Flagship Header Tag */}
        <div className="flex items-center justify-between mb-8 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-brand-purple/10 border border-brand-purple/30 text-brand-purple font-bold">
              FLAGSHIP 02
            </span>
            <span className="font-mono text-xs text-slate-400">
              AI AUDIO ENGINE & ANDROID ARCHITECTURE
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Smartphone className="w-3.5 h-3.5 text-brand-purple" />
            <span>KOTLIN • EXOPLAYER • ROOM DB</span>
          </div>
        </div>

        {/* Project Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-mono tracking-tight uppercase">
              MRJ MUSIC
            </h2>
            <p className="text-lg sm:text-xl text-brand-purple font-mono mt-2">
              Intelligent Audio Platform with Offline Neural Caching & ExoPlayer Core
            </p>
            <p className="text-slate-300 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
              Engineered with on-device acoustic feature extraction, BPM tempo clustering, NLP natural language music discovery, and offline-first Room database synchronization for uninterrupted playback anywhere.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end">
            <Button
              variant="secondary"
              size="md"
              className="w-full border-brand-purple/40 hover:border-brand-purple text-brand-purple hover:text-white"
              onClick={() => setModalOpen(true)}
            >
              EXPLORE AUDIO ARCHITECTURE →
            </Button>
          </div>
        </div>

        {/* Visual Split: Architecture Specs + Interactive Mobile Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Architectural Breakdown */}
          <div className="lg:col-span-6 space-y-6">
            <GlassPanel variant="solid" className="p-6 sm:p-8 bg-surface-100/90 border-white/10">
              <span className="font-mono text-xs text-slate-400 uppercase tracking-widest block mb-4">
                ENGINEERED AUDIO ARCHITECTURE
              </span>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-brand-purple font-bold">01</span>
                    <span className="text-white">Acoustic ML Vector Classifier</span>
                  </div>
                  <span className="text-slate-400">BPM / Mood Clustering</span>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-brand-purple font-bold">02</span>
                    <span className="text-white">ExoPlayer Hardware Pipeline</span>
                  </div>
                  <span className="text-slate-400">Gapless / DSP Audio Focus</span>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-brand-purple font-bold">03</span>
                    <span className="text-white">Room DB Local Indexer</span>
                  </div>
                  <span className="text-slate-400">MediaStore + Offline Sync</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-2.5">
                <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block mb-2">
                  KEY DIFFERENTIATORS
                </span>
                {project.engineeringHighlights.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </GlassPanel>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface-100 border border-white/5 font-mono">
                <span className="text-[10px] text-slate-400 uppercase block">PERSISTENCE MODEL</span>
                <span className="text-sm font-bold text-white mt-1 block">Room DB + IndexedDB</span>
              </div>

              <div className="p-4 rounded-xl bg-surface-100 border border-white/5 font-mono">
                <span className="text-[10px] text-slate-400 uppercase block">PLAYBACK CORE</span>
                <span className="text-sm font-bold text-brand-purple mt-1 block">Android ExoPlayer</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Smartphone Device Frame */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[340px] rounded-[40px] p-4 bg-surface-300 border-4 border-slate-700/80 shadow-[0_0_50px_rgba(139,92,246,0.2)]">
              {/* Phone Speaker Notch */}
              <div className="w-28 h-4 bg-surface-400 rounded-full mx-auto mb-4 border border-white/10" />

              {/* Phone Screen Container */}
              <div className="rounded-[28px] bg-surface-400 p-5 border border-white/10 flex flex-col justify-between min-h-[480px]">
                {/* Screen Header Bar */}
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-3 border-b border-white/5">
                  <div className="flex items-center gap-1.5 text-white">
                    <Disc className="w-3.5 h-3.5 text-brand-purple animate-spin-slow" />
                    <span className="font-bold">MRJ MUSIC</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOfflineMode(!isOfflineMode)}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] transition-colors ${
                      isOfflineMode
                        ? "bg-brand-purple/20 border-brand-purple text-brand-purple"
                        : "bg-surface-200 border-white/10 text-slate-400"
                    }`}
                  >
                    {isOfflineMode ? <WifiOff className="w-2.5 h-2.5" /> : <Wifi className="w-2.5 h-2.5" />}
                    <span>{isOfflineMode ? "OFFLINE ROOM" : "STREAM"}</span>
                  </button>
                </div>

                {/* Simulated Album Art & Waveform */}
                <div className="my-4 flex flex-col items-center">
                  <div className="relative w-36 h-36 rounded-2xl bg-gradient-to-br from-brand-purple/30 to-brand-cyan/20 border border-white/15 p-4 flex flex-col items-center justify-center shadow-glass">
                    <Activity className={`w-12 h-12 text-white ${isPlaying ? "animate-pulse text-brand-purple" : "opacity-40"}`} />
                    <span className="font-mono text-[10px] text-white/80 mt-2 font-bold uppercase">
                      {currentTrack.mood}
                    </span>
                  </div>

                  {/* Animated Waveform Visualizer Bars */}
                  <div className="flex items-center gap-1 mt-4 h-8">
                    {[40, 75, 95, 60, 85, 100, 70, 50, 90, 65, 45, 80].map((h, i) => (
                      <div
                        key={i}
                        className="w-1 bg-brand-purple rounded-full transition-all duration-200"
                        style={{
                          height: isPlaying ? `${h}%` : "15%",
                          opacity: isPlaying ? 0.9 : 0.3,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Track Metadata */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-mono text-sm font-bold text-white truncate max-w-[180px]">
                      {currentTrack.title}
                    </h4>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface-200 text-brand-purple border border-white/5">
                      {currentTrack.bpm} BPM
                    </span>
                  </div>
                  <p className="font-mono text-xs text-slate-400">
                    {currentTrack.artist} • {currentTrack.genre}
                  </p>
                </div>

                {/* Progress Scrubber */}
                <div className="space-y-1 my-2">
                  <div className="w-full bg-surface-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-brand-purple h-full rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[9px] text-slate-400">
                    <span>1:24</span>
                    <span>3:45</span>
                  </div>
                </div>

                {/* Interactive Player Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={handlePrevTrack}
                    className="p-2 rounded-full bg-surface-200 text-slate-300 hover:text-white"
                    aria-label="Previous Track"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-3.5 rounded-full bg-brand-purple text-white shadow-glow-purple hover:scale-105 transition-all"
                    aria-label={isPlaying ? "Pause Track" : "Play Track"}
                  >
                    {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextTrack}
                    className="p-2 rounded-full bg-surface-200 text-slate-300 hover:text-white"
                    aria-label="Next Track"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>

                {/* Storage Telemetry Pill */}
                <div className="mt-3 p-1.5 rounded-lg bg-surface-300 border border-white/5 flex items-center justify-between font-mono text-[9px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <HardDrive className="w-3 h-3 text-brand-purple" />
                    ROOM CACHE
                  </span>
                  <span className="text-white">128 FLAC TRACKS INDEXED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CaseStudyModal
        study={project}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
};
