// Función 1 — factorial(n)
function factorial(n) {
  if (typeof n !== 'number' || !Number.isInteger(n)) {
    throw new TypeError('Se esperaba un entero.');
  }
  if (n < 0) {
    throw new RangeError('No se puede calcular el factorial de un número negativo.');
  }
  if (n === 0) return 1;
  
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Función 2 — isPrime(n)
function isPrime(n) {
  if (typeof n !== 'number' || !Number.isInteger(n)) {
    return false;
  }
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  
  for (let i = 3; i <= Math.floor(Math.sqrt(n)); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

// Función 3 — clamp(value, min, max)
function clamp(value, min, max) {
  if (min > max) {
    throw new RangeError('El valor mínimo no puede ser mayor que el máximo.');
  }
  return Math.min(Math.max(value, min), max);
}

module.exports = { factorial, isPrime, clamp };
