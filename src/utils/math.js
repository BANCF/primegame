export function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  let i = 5;
  while (i * i <= num) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
    i += 6;
  }
  return true;
}

export function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate a pair: one prime, one composite
export function generatePair(maxLimit = 1000) {
  let prime, composite;
  
  // Find a prime
  while (true) {
    let num = getRandomInt(10, maxLimit);
    if (isPrime(num)) {
      prime = num;
      break;
    }
  }

  // Find a composite
  while (true) {
    let num = getRandomInt(10, maxLimit);
    if (!isPrime(num) && num > 1) {
      composite = num;
      break;
    }
  }

  // Shuffle them
  const isPrimeFirst = Math.random() > 0.5;
  return [
    {
      id: crypto.randomUUID(),
      value: isPrimeFirst ? prime : composite,
      isPrime: isPrimeFirst
    },
    {
      id: crypto.randomUUID(),
      value: isPrimeFirst ? composite : prime,
      isPrime: !isPrimeFirst
    }
  ];
}
