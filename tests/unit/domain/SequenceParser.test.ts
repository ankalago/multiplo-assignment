import 'reflect-metadata';
import { SequenceParser } from '../../../src/domain/services/SequenceParser';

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
});

