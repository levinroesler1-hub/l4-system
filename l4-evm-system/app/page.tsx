"use client";
import React, { useState } from 'react';
import MatrixBackground from '../components/MatrixBackground';
import { Database, Cpu, Zap } from 'lucide-react';

export default function Home() {
  const [mining, setMining] = useState(false);
  return (
    <main className="relative min-h-screen bg-black text-green-500 font-mono overflow-hidden">
      <MatrixBackground />
      <div className="relative z-10 flex h-screen">
        {/* Links: Wallet */}
        <div className="w-1/2 p-10 flex flex-col border-r border-green-500/30 bg-black/40">
          <h1 className="text-4xl font-bold mb-4">L4_WALLET_01</h1>
          <div className="text-6xl text-white font-bold my-10">1.245,50 ETH</div>
          <div className="mt-auto p-4 border border-green-900 bg-green-900/10">
            <p className="text-xs">CLOUD_STORAGE_STATUS: FULL_LIVE_SYNC_OK</p>
          </div>
        </div>
        
        {/* Mitte: Das I */}
        <div className="w-1 bg-green-500 shadow-[0_0_20px_#0f0] z-20" />

        {/* Rechts: Miner */}
        <div className="w-1/2 p-10 bg-black/20 flex flex-col">
          <h2 className="text-2xl mb-10 flex items-center gap-2"><Cpu /> HARDWARE_MINER</h2>
          <div className="space-y-6">
            <p className="text-xs opacity-70">ALLOCATION: 512 CORES / 2TB RAM / WebGPU 6GB+</p>
            <button 
              onClick={() => setMining(!mining)}
              className="w-full py-6 border-2 border-green-500 font-bold text-2xl hover:bg-green-500 hover:text-black transition-all"
            >
              {mining ? "STOP_MINING" : "START_MINING (L4_CHANCE)"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
