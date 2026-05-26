const { maskEmail, reverseWords, extractHashtags } = require('../src/stringProcessor');

describe('stringProcessor', () => {

  describe('maskEmail()', () => {
    it('oculta el usuario del email correctamente', () => {
      expect(maskEmail('sergio@gmail.com')).toBe('s****o@gmail.com');
      expect(maskEmail('ana@hotmail.com')).toBe('a*a@hotmail.com');
    });

    it('devuelve el email sin cambios si el usuario tiene solo 1 carácter', () => {
      expect(maskEmail('a@gmail.com')).toBe('a@gmail.com');
    });

    it('lanza Error si el email no contiene @', () => {
      expect(() => maskEmail('emailinvalido')).toThrow(Error);
      expect(() => maskEmail('sergio.gmail.com')).toThrow('@');
    });

    it('maneja correctamente usuarios de 2 caracteres', () => {
      expect(maskEmail('ab@test.com')).toBe('ab@test.com');
    });
  });

  describe('reverseWords()', () => {
    it('invierte el orden de las palabras correctamente', () => {
      expect(reverseWords('hola mundo node')).toBe('node mundo hola');
      expect(reverseWords('uno dos tres')).toBe('tres dos uno');
    });

    it('maneja espacios múltiples entre palabras', () => {
      expect(reverseWords('hola    mundo')).toBe('mundo hola');
      expect(reverseWords('uno  dos   tres')).toBe('tres dos uno');
    });

    it('devuelve cadena vacía si el texto está vacío o es solo espacios', () => {
      expect(reverseWords('')).toBe('');
      expect(reverseWords('   ')).toBe('');
    });

    it('funciona con una sola palabra', () => {
      expect(reverseWords('hola')).toBe('hola');
    });
  });

  describe('extractHashtags()', () => {
    it('extrae múltiples hashtags correctamente', () => {
      const result = extractHashtags('Me gusta #node y #testing');
      expect(result).toEqual(['#node', '#testing']);
    });

    it('devuelve array vacío si no hay hashtags', () => {
      expect(extractHashtags('texto sin hashtags')).toEqual([]);
    });

    it('no cuenta # solo sin texto después', () => {
      expect(extractHashtags('esto es un #')).toEqual([]);
      expect(extractHashtags('#')).toEqual([]);
    });

    it('extrae hashtags con números', () => {
      expect(extractHashtags('#node2024 es genial')).toEqual(['#node2024']);
    });

    it('maneja múltiples hashtags juntos', () => {
      expect(extractHashtags('#javascript #node #testing')).toEqual(['#javascript', '#node', '#testing']);
    });
  });

});
