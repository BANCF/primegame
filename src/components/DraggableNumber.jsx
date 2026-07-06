import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

export default function DraggableNumber({ item, onDrop, containerRef }) {
  const controls = useAnimation();

  // Random start position across most of the screen
  const [startPos] = useState(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1000;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const x = (Math.random() - 0.5) * (w - 100); 
    const y = (Math.random() - 0.5) * (h - 100); 
    return { x, y };
  });

  useEffect(() => {
    let isMounted = true;
    const floatAround = async () => {
      while (isMounted) {
        const w = typeof window !== 'undefined' ? window.innerWidth : 1000;
        const h = typeof window !== 'undefined' ? window.innerHeight : 800;
        await controls.start({
          x: (Math.random() - 0.5) * (w - 100),
          y: (Math.random() - 0.5) * (h - 100),
          transition: { duration: 8 + Math.random() * 7, ease: "linear" }
        });
      }
    };
    floatAround();
    return () => { isMounted = false; };
  }, [controls]);

  const handleDragEnd = (event, info) => {
    const dropX = info.point.x;
    const dropY = info.point.y;
    onDrop(item, dropX, dropY);
  };

  return (
    <motion.div
      className="floating-wrapper"
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        zIndex: 10
      }}
      initial={{ x: startPos.x, y: startPos.y }}
      animate={controls}
    >
      <motion.div
        className="number-asteroid"
        style={{
          background: item.color ? `radial-gradient(circle at 30% 30%, ${item.color[0]}, ${item.color[1]})` : undefined
        }}
        drag
        dragSnapToOrigin={true}
        dragConstraints={containerRef}
        dragElastic={0.2}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
        whileDrag={{ scale: 1.3, zIndex: 50, boxShadow: "0 0 30px rgba(255,255,255,0.8)" }}
        whileTap={{ scale: 1.1 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.5 }}
      >
        {item.value}
      </motion.div>
    </motion.div>
  );
}
