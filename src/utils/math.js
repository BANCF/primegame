export function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const PRIMES = [43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 573, 2027];
const COMPOSITES = [51, 55, 57, 63, 65, 69, 75, 77, 81, 85, 87, 91, 576, 2026];
const COLORS = [
  ['#ff7eb3', '#ff758c'],
  ['#84fab0', '#8fd3f4'],
  ['#a18cd1', '#fbc2eb'],
  ['#fccb90', '#d57eeb'],
  ['#e0c3fc', '#8ec5fc'],
  ['#4facfe', '#00f2fe'],
  ['#fa709a', '#fee140']
];

export function generateAllNumbers() {
  const allNumbers = [];
  
  PRIMES.forEach(p => {
    allNumbers.push({
      id: crypto.randomUUID(),
      value: p,
      isPrime: true,
      color: COLORS[getRandomInt(0, COLORS.length - 1)]
    });
  });

  COMPOSITES.forEach(c => {
    allNumbers.push({
      id: crypto.randomUUID(),
      value: c,
      isPrime: false,
      color: COLORS[getRandomInt(0, COLORS.length - 1)]
    });
  });

  // Shuffle the array
  for (let i = allNumbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allNumbers[i], allNumbers[j]] = [allNumbers[j], allNumbers[i]];
  }

  return allNumbers;
}
