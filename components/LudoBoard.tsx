
import React, { useState, useEffect, useCallback } from 'react';
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, RotateCcw, MessageSquare, Timer } from 'lucide-react';

interface LudoBoardProps {
  mode: '2P' | '4P';
  entryFee: number;
  onEnd: () => void;
  t: any;
}

const LudoBoard: React.FC<LudoBoardProps> = ({ mode, entryFee, onEnd, t }) => {
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [turn, setTurn] = useState(0); // 0: Player, 1: CPU
  const [tokens, setTokens] = useState({
    player: [0, 0, 0, 0], // Position indices
    cpu: [0, 0, 0, 0]
  });
  const [timeLeft, setTimeLeft] = useState(45);
  const [missedTurns, setMissedTurns] = useState(0);

  const prize = Math.round(entryFee * (mode === '2P' ? 2 : 4) * 0.94);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          handleAutoLoss();
          return 45;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAutoLoss = () => {
    setMissedTurns(prev => {
      if (prev + 1 >= 3) {
        alert("Auto-loss due to inactivity!");
        onEnd();
        return 0;
      }
      return prev + 1;
    });
  };

  const rollDice = useCallback(() => {
    if (isRolling || turn !== 0) return;
    setIsRolling(true);
    
    let count = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      count++;
      if (count > 10) {
        clearInterval(interval);
        setIsRolling(false);
        // Turn over logic would go here in real game
        setTimeout(() => setTurn(1), 1000); // Mock CPU turn
      }
    }, 80);
  }, [isRolling, turn]);

  // Dice Icons mapping
  const DiceIcon = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6][diceValue - 1];

  return (
    <div className="flex flex-col gap-4">
      {/* Game Header */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">VS</div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase">{t.prize}</p>
            <p className="text-lg font-bold text-green-600">৳{prize}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-gray-500 font-bold uppercase">{t.autoLossWarning}</p>
            <p className="text-sm font-bold text-orange-500">Missed: {missedTurns}/3</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-indigo-600 flex items-center justify-center relative">
            <span className="font-bold text-gray-800">{timeLeft}</span>
            <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm">
              <Timer size={12} className="text-indigo-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Board Rendering - Abstract representation */}
      <div className="relative bg-white p-2 rounded-xl shadow-inner border-2 border-gray-300">
        <div className="ludo-grid">
          {/* Main sections for 2P/4P */}
          {/* Top Left: Red Home */}
          <div className="grid grid-cols-6 grid-rows-6 col-start-1 col-end-7 row-start-1 row-end-7 red p-2">
            <div className="col-span-6 row-span-6 bg-white rounded-lg flex items-center justify-center gap-2 flex-wrap p-2">
              <div className="w-4 h-4 rounded-full red"></div>
              <div className="w-4 h-4 rounded-full red"></div>
              <div className="w-4 h-4 rounded-full red"></div>
              <div className="w-4 h-4 rounded-full red"></div>
            </div>
          </div>
          {/* Path areas and other homes omitted for brevity in prototype but grid is established */}
          <div className="col-start-7 col-end-10 row-start-1 row-end-7 grid grid-cols-3 grid-rows-6">
            {Array.from({length: 18}).map((_, i) => (
              <div key={`p1-${i}`} className={`ludo-cell ${[7, 10, 13, 16, 17].includes(i) ? 'green' : ''}`}></div>
            ))}
          </div>
          {/* Top Right: Green Home */}
          <div className="grid grid-cols-6 grid-rows-6 col-start-10 col-end-16 row-start-1 row-end-7 green p-2">
            <div className="col-span-6 row-span-6 bg-white rounded-lg"></div>
          </div>
          {/* Middle Left: Path */}
          <div className="col-start-1 col-end-7 row-start-7 row-end-10 grid grid-cols-6 grid-rows-3">
             {Array.from({length: 18}).map((_, i) => (
              <div key={`p2-${i}`} className={`ludo-cell ${[1, 7, 8, 9, 10, 11].includes(i) ? 'red' : ''}`}></div>
            ))}
          </div>
          {/* Center */}
          <div className="col-start-7 col-end-10 row-start-7 row-end-10 bg-gray-200 border-2 border-white flex items-center justify-center">
             <div className="text-[10px] font-bold text-gray-400">WIN</div>
          </div>
          {/* Middle Right: Path */}
           <div className="col-start-10 col-end-16 row-start-7 row-end-10 grid grid-cols-6 grid-rows-3">
              {Array.from({length: 18}).map((_, i) => (
              <div key={`p3-${i}`} className={`ludo-cell ${[6, 7, 8, 9, 10, 16].includes(i) ? 'yellow' : ''}`}></div>
            ))}
          </div>
          {/* Bottom Left: Blue Home */}
          <div className="grid grid-cols-6 grid-rows-6 col-start-1 col-end-7 row-start-10 row-end-16 blue p-2">
            <div className="col-span-6 row-span-6 bg-white rounded-lg"></div>
          </div>
          {/* Bottom Path */}
          <div className="col-start-7 col-end-10 row-start-10 row-end-16 grid grid-cols-3 grid-rows-6">
             {Array.from({length: 18}).map((_, i) => (
              <div key={`p4-${i}`} className={`ludo-cell ${[0, 1, 4, 7, 10].includes(i) ? 'blue' : ''}`}></div>
            ))}
          </div>
          {/* Bottom Right: Yellow Home */}
          <div className="grid grid-cols-6 grid-rows-6 col-start-10 col-end-16 row-start-10 row-end-16 yellow p-2">
            <div className="col-span-6 row-span-6 bg-white rounded-lg"></div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-4">
        <button className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 hover:bg-gray-50 transition-all">
          <MessageSquare className="text-gray-400" />
          <span className="text-[10px] font-bold uppercase text-gray-500">Emojis</span>
        </button>

        <div className="flex flex-col items-center justify-center gap-2">
           <button 
            onClick={rollDice}
            disabled={isRolling || turn !== 0}
            className={`w-16 h-16 rounded-2xl shadow-lg flex items-center justify-center transition-all transform active:scale-95 ${turn === 0 ? 'bg-indigo-600 text-white cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
          >
            <DiceIcon size={32} className={isRolling ? 'animate-spin' : ''} />
          </button>
          <span className="text-[10px] font-bold uppercase text-indigo-600">{isRolling ? 'Rolling...' : t.diceRoll}</span>
        </div>

        <button 
          onClick={() => { if(confirm("Exit Match? You will lose entry fee.")) onEnd(); }}
          className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 hover:bg-red-50 hover:text-red-500 transition-all text-gray-400"
        >
          <RotateCcw />
          <span className="text-[10px] font-bold uppercase text-gray-500">Exit</span>
        </button>
      </div>

      {/* Opponent Info */}
      <div className="bg-indigo-900 rounded-2xl p-4 text-white flex items-center justify-between">
         <div className="flex items-center gap-3">
           <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">O</div>
           <div>
             <p className="text-xs text-indigo-200 font-bold uppercase">Opponent</p>
             <p className="text-sm font-bold">ProLudoMaster</p>
           </div>
         </div>
         <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${turn === 1 ? 'bg-green-500 animate-pulse' : 'bg-indigo-800'}`}>
           {turn === 1 ? "Opponent's Turn" : "Waiting..."}
         </div>
      </div>
    </div>
  );
};

export default LudoBoard;
