import React, { forwardRef } from 'react';

const DropZone = forwardRef(({ type, label }, ref) => {
  const isPrime = type === 'prime';
  return (
    <div
      ref={ref}
      className={`planet ${isPrime ? 'planet-prime' : 'planet-comp'}`}
      style={{
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        ...(isPrime ? { left: '10%' } : { right: '10%' }),
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '1rem', color: '#fff', marginBottom: '5px' }}>{label}</div>
      </div>
    </div>
  );
});

export default DropZone;
