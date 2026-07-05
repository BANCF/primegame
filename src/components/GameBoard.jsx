import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import DropZone from './DropZone';
import DraggableNumber from './DraggableNumber';
import { generatePair } from '../utils/math';

export default function GameBoard() {
  const [numbers, setNumbers] = useState([]);
  const [scorePrime, setScorePrime] = useState(0);
  const [scoreComp, setScoreComp] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [customTime, setCustomTime] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [warning, setWarning] = useState(null);

  const containerRef = useRef(null);
  const primeRef = useRef(null);
  const compRef = useRef(null);

  const startGame = () => {
    setScorePrime(0);
    setScoreComp(0);
    setTimeLeft(customTime);
    setIsPlaying(true);
    setGameOver(false);
    setNumbers(generatePair(1000));
  };

  useEffect(() => {
    let timer;
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
      setGameOver(true);
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  // Watch for empty numbers array to spawn new pair
  useEffect(() => {
    let spawnInterval;
    if (isPlaying && timeLeft > 0) {
      spawnInterval = setInterval(() => {
        setNumbers((prev) => {
          if (prev.length >= 30) return prev;
          return [...prev, ...generatePair(1000)];
        });
      }, 1000);
    }
    return () => clearInterval(spawnInterval);
  }, [isPlaying, timeLeft]);

  // Check collision using DOM bounding rects
  const checkCollision = (x, y, ref) => {
    if (!ref.current) return false;
    const rect = ref.current.getBoundingClientRect();
    return (
      x >= rect.left &&
      x <= rect.right &&
      y >= rect.top &&
      y <= rect.bottom
    );
  };

  // Memoize stars so they don't recalculate every second on timeLeft tick
  const stars = useMemo(() => {
    return [...Array(50)].map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 3 + 1}px`,
      height: `${Math.random() * 3 + 1}px`,
      animationDelay: `${Math.random() * 2}s`
    }));
  }, []);

  const handleDrop = (item, dropX, dropY) => {
    const isOverPrime = checkCollision(dropX, dropY, primeRef);
    const isOverComp = checkCollision(dropX, dropY, compRef);

    if (isOverPrime || isOverComp) {
      let isCorrect = false;
      if (isOverPrime && item.isPrime) isCorrect = true;
      if (isOverComp && !item.isPrime) isCorrect = true;

      if (isCorrect) {
        if (isOverPrime) setScorePrime((s) => s + 10);
        if (isOverComp) setScoreComp((s) => s + 10);
        
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { x: dropX / window.innerWidth, y: dropY / window.innerHeight },
          colors: isOverPrime ? ['#45f3ff', '#ffffff'] : ['#ff8a45', '#ff2a00']
        });
        
        // Remove item
        setNumbers((prev) => prev.filter(n => n.id !== item.id));

        return true;
      } else {
        if (isOverPrime) setScorePrime((s) => Math.max(0, s - 5));
        if (isOverComp) setScoreComp((s) => Math.max(0, s - 5));
        
        setWarning(`Sai rồi! ${item.value} không phải ${isOverPrime ? 'Số Nguyên Tố' : 'Hợp Số'}`);
        setTimeout(() => setWarning(null), 2000);
        return false;
      }
    }
    return null; // dropped in space
  };

  return (
    <div className="game-container" ref={containerRef} style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <div className="stars-bg"></div>
      {/* Background stars (pure css) */}
      {stars.map((style, i) => (
        <div key={i} className="star" style={style} />
      ))}

      {/* Warning Toast */}
      <AnimatePresence>
        {warning && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            style={{
              position: 'absolute',
              top: '100px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(255, 69, 69, 0.9)',
              padding: '15px 30px',
              borderRadius: '30px',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: 'white',
              zIndex: 200,
              boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
              pointerEvents: 'none'
            }}
          >
            {warning}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HUD */}
      <div className="hud">
        <div className="score" style={{color: '#45f3ff'}}>Đội Nguyên Tố: {scorePrime}</div>
        <div className="time">Thời gian: {timeLeft}s</div>
        <div className="score" style={{color: '#ff4545'}}>Đội Hợp Số: {scoreComp}</div>
      </div>

      {/* Planets */}
      <DropZone ref={primeRef} type="prime" label="SỐ NGUYÊN TỐ" />
      <DropZone ref={compRef} type="comp" label="HỢP SỐ" />

      {/* Numbers */}
      <AnimatePresence>
        {isPlaying && numbers.map((item) => (
          <DraggableNumber
            key={item.id}
            item={item}
            onDrop={handleDrop}
            containerRef={containerRef}
          />
        ))}
      </AnimatePresence>

      {/* Menus */}
      {!isPlaying && !gameOver && (
        <div className="game-over">
          <h1 style={{ fontSize: '4rem', color: '#45f3ff', textShadow: '0 0 20px #45f3ff' }}>VŨ TRỤ SỐ</h1>
          <p style={{ marginTop: '10px', fontSize: '1.2rem' }}>Phân loại Số Nguyên Tố và Hợp Số</p>
          
          <div className="setup-box">
            <label>Thời gian chơi (giây):</label>
            <input type="number" value={customTime} onChange={(e) => setCustomTime(Number(e.target.value) || 60)} />
            <button className="btn" onClick={startGame}>Chơi Ngay</button>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="game-over">
          <h1 style={{ fontSize: '4rem', color: '#ff4545', textShadow: '0 0 20px #ff4545' }}>HẾT GIỜ!</h1>
          <div style={{ display: 'flex', gap: '40px', marginTop: '20px', fontSize: '2rem' }}>
            <div style={{color: '#45f3ff', textAlign: 'center'}}>
              <div>Đội Nguyên Tố</div>
              <div style={{fontSize: '3rem', fontWeight: 'bold'}}>{scorePrime}</div>
            </div>
            <div style={{color: '#ff4545', textAlign: 'center'}}>
              <div>Đội Hợp Số</div>
              <div style={{fontSize: '3rem', fontWeight: 'bold'}}>{scoreComp}</div>
            </div>
          </div>
          <button className="btn" style={{marginTop: '30px'}} onClick={startGame}>Chơi Lại</button>
        </div>
      )}
    </div>
  );
}
