import 'reflect-metadata';
import { SequenceParser } from '../../../src/domain/services';
import { BowlingError } from '../../../src/domain/errors';

describe('SequenceParser', () => {
  let parser: SequenceParser;

  beforeEach(() => {
    parser = new SequenceParser();
  });

  describe('parse - normal frames', () => {
    it('should parse a sequence of digits', () => {
      const result = parser.parse('12345123451234512345');
      expect(result).toEqual([1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5]);
    });

    it('should parse zeros', () => {
      const result = parser.parse('00000000000000000000');
      expect(result).toEqual([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    });

    it('should parse mixed digits', () => {
      const result = parser.parse('9010203040');
      expect(result).toEqual([9, 0, 1, 0, 2, 0, 3, 0, 4, 0]);
    });
  });

  describe('parse - strikes', () => {
    it('should parse X as 10', () => {
      const result = parser.parse('X');
      expect(result).toEqual([10]);
    });

    it('should parse lowercase x as 10', () => {
      const result = parser.parse('x');
      expect(result).toEqual([10]);
    });

    it('should parse perfect game (12 strikes)', () => {
      const result = parser.parse('XXXXXXXXXXXX');
      expect(result).toEqual([10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10]);
    });

    it('should parse mixed strikes and numbers', () => {
      const result = parser.parse('X45X23');
      expect(result).toEqual([10, 4, 5, 10, 2, 3]);
    });
  });

  describe('parse - miss (gutter)', () => {
    it('should parse - as 0', () => {
      const result = parser.parse('-');
      expect(result).toEqual([0]);
    });

    it('should parse heartbreak sequence 9-9-9-9-9-9-9-9-9-9-', () => {
      const result = parser.parse('9-9-9-9-9-9-9-9-9-9-');
      expect(result).toEqual([9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0]);
    });

    it('should parse mixed miss and numbers', () => {
      const result = parser.parse('1-2-3-');
      expect(result).toEqual([1, 0, 2, 0, 3, 0]);
    });
  });

  describe('parse - spares', () => {
    it('should parse spare as 10 minus previous roll', () => {
      const result = parser.parse('5/');
      expect(result).toEqual([5, 5]);
    });

    it('should parse spare after 0 as 10', () => {
      const result = parser.parse('0/');
      expect(result).toEqual([0, 10]);
    });

    it('should parse spare after 9 as 1', () => {
      const result = parser.parse('9/');
      expect(result).toEqual([9, 1]);
    });

    it('should parse all spares sequence', () => {
      // 5/5/5/5/5/5/5/5/5/5/5 = 21 characters, 21 rolls
      const result = parser.parse('5/5/5/5/5/5/5/5/5/5/5');
      expect(result).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    });

    it('should parse mixed spares and numbers', () => {
      const result = parser.parse('3/45');
      expect(result).toEqual([3, 7, 4, 5]);
    });
  });

  describe('validation', () => {
    it('should throw error for empty sequence', () => {
      expect(() => parser.parse('')).toThrow(BowlingError);
      expect(() => parser.parse('')).toThrow('Sequence cannot be empty');
    });

    it('should throw error for whitespace-only sequence', () => {
      expect(() => parser.parse('   ')).toThrow(BowlingError);
      expect(() => parser.parse('   ')).toThrow('Sequence cannot be empty');
    });

    it('should throw error for invalid characters', () => {
      expect(() => parser.parse('ABC')).toThrow(BowlingError);
      expect(() => parser.parse('ABC')).toThrow('Sequence contains invalid characters');
    });

    it('should throw error for special characters', () => {
      expect(() => parser.parse('12#45')).toThrow(BowlingError);
      expect(() => parser.parse('12@45')).toThrow(BowlingError);
    });

    it('should throw error for sequence starting with spare', () => {
      expect(() => parser.parse('/5')).toThrow(BowlingError);
      expect(() => parser.parse('/5')).toThrow('Sequence cannot start with a spare');
    });

    it('should throw error for consecutive spares', () => {
      expect(() => parser.parse('5//3')).toThrow(BowlingError);
      expect(() => parser.parse('5//3')).toThrow('Sequence cannot have consecutive spares');
    });

    it('should throw error for spare after strike', () => {
      expect(() => parser.parse('X/')).toThrow(BowlingError);
      expect(() => parser.parse('X/')).toThrow('Spare cannot follow a strike');
    });
  });
});

