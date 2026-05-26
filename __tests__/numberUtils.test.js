const { factorial, isPrime, clamp } = require('../src/numberUtils');

describe('numberUtils', () => {

  describe('factorial()', () => {
    it('devuelve el factorial correcto para un número positivo', () => {
      expect(factorial(5)).toBe(120);
      expect(factorial(3)).toBe(6);
    });

    it('devuelve 1 para factorial de 0', () => {
      expect(factorial(0)).toBe(1);
    });

    it('lanza RangeError para números negativos', () => {
      expect(() => factorial(-5)).toThrow(RangeError);
      expect(() => factorial(-1)).toThrow('negativo');
    });

    it('lanza TypeError si el argumento no es un entero', () => {
      expect(() => factorial(3.5)).toThrow(TypeError);
      expect(() => factorial('hola')).toThrow(TypeError);
    });
  });

  describe('isPrime()', () => {
    it('devuelve true para números primos conocidos', () => {
      expect(isPrime(2)).toBe(true);
      expect(isPrime(3)).toBe(true);
      expect(isPrime(5)).toBe(true);
      expect(isPrime(7)).toBe(true);
      expect(isPrime(11)).toBe(true);
      expect(isPrime(13)).toBe(true);
    });

    it('devuelve false para números no primos', () => {
      expect(isPrime(4)).toBe(false);
      expect(isPrime(6)).toBe(false);
      expect(isPrime(9)).toBe(false);
      expect(isPrime(15)).toBe(false);
    });

    it('devuelve false para 0 y 1', () => {
      expect(isPrime(0)).toBe(false);
      expect(isPrime(1)).toBe(false);
    });

    it('devuelve false para números negativos', () => {
      expect(isPrime(-5)).toBe(false);
      expect(isPrime(-2)).toBe(false);
    });
  });

  describe('clamp()', () => {
    it('devuelve el valor si está dentro del rango', () => {
      expect(clamp(5, 1, 10)).toBe(5);
      expect(clamp(7, 0, 100)).toBe(7);
    });

    it('devuelve min si el valor es menor', () => {
      expect(clamp(-5, 0, 10)).toBe(0);
      expect(clamp(1, 5, 10)).toBe(5);
    });

    it('devuelve max si el valor es mayor', () => {
      expect(clamp(15, 0, 10)).toBe(10);
      expect(clamp(100, 1, 50)).toBe(50);
    });

    it('funciona cuando min === max', () => {
      expect(clamp(5, 10, 10)).toBe(10);
      expect(clamp(15, 10, 10)).toBe(10);
    });

    it('lanza RangeError si min > max', () => {
      expect(() => clamp(5, 10, 5)).toThrow(RangeError);
      expect(() => clamp(0, 100, 50)).toThrow('mínimo');
    });

    it('funciona con valores en los límites exactos', () => {
      expect(clamp(1, 1, 10)).toBe(1);
      expect(clamp(10, 1, 10)).toBe(10);
    });
  });

});
