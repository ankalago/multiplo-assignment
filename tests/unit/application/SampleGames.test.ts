import 'reflect-metadata';
import { SequenceParser } from '../../../src/domain/services';
import { BowlingScoreCalculator } from '../../../src/domain/services';
import { CalculateScoreService } from '../../../src/application/usecases';

describe('Sample Games - Integration', () => {
  let parser: SequenceParser;
  let calculator: BowlingScoreCalculator;
  let service: CalculateScoreService;

  beforeEach(() => {
    parser = new SequenceParser();
    calculator = new BowlingScoreCalculator();
    service = new CalculateScoreService(parser, calculator);
  });

  describe('Perfect game', () => {
    it('XXXXXXXXXXXX → 300', () => {
      expect(service.execute('XXXXXXXXXXXX')).toBe(300);
    });
  });

  describe('All spares with 5', () => {
    it('5/5/5/5/5/5/5/5/5/5/5 → 150', () => {
      expect(service.execute('5/5/5/5/5/5/5/5/5/5/5')).toBe(150);
    });
  });

  describe('Normal game without strikes or spares', () => {
    it('12345123451234512345 → 60', () => {
      expect(service.execute('12345123451234512345')).toBe(60);
    });
  });

  describe('All zeros (gutter game)', () => {
    it('00000000000000000000 → 0', () => {
      expect(service.execute('00000000000000000000')).toBe(0);
    });
  });

  describe('Heartbreak (9 pins each frame)', () => {
    it('9-9-9-9-9-9-9-9-9-9- → 90', () => {
      // 10 frames of 9 + miss = 9 each
      expect(service.execute('9-9-9-9-9-9-9-9-9-9-')).toBe(90);
    });
  });

  describe('All ones', () => {
    it('11111111111111111111 → 20', () => {
      expect(service.execute('11111111111111111111')).toBe(20);
    });
  });

  describe('Mixed game with strikes, spares and normal frames', () => {
    it('X3/X458/XXX2/X32 → expected score', () => {
      // Frame 1: X = 10 + 3 + 7 = 20
      // Frame 2: 3/ = 10 + 10 = 20
      // Frame 3: X = 10 + 4 + 5 = 19
      // Frame 4: 45 = 9
      // Frame 5: 8/ = 10 + 10 = 20
      // Frame 6: X = 10 + 10 + 10 = 30
      // Frame 7: X = 10 + 10 + 2 = 22
      // Frame 8: X = 10 + 2 + 8 = 20
      // Frame 9: 2/ = 10 + 10 = 20
      // Frame 10: X32 = 10 + 3 + 2 = 15
      // Total: 20 + 20 + 19 + 9 + 20 + 30 + 22 + 20 + 20 + 15 = 195
      expect(service.execute('X3/X458/XXX2/X32')).toBe(195);
    });
  });

  describe('Spare in 10th frame', () => {
    it('0000000000000000005/5 → 15', () => {
      // Frames 1-9: 0
      // Frame 10: 5/ + 5 = 15
      expect(service.execute('0000000000000000005/5')).toBe(15);
    });
  });

  describe('Strike in 10th frame', () => {
    it('000000000000000000X34 → 17', () => {
      // Frames 1-9: 0
      // Frame 10: X + 3 + 4 = 17
      expect(service.execute('000000000000000000X34')).toBe(17);
    });
  });

  describe('All nines with miss', () => {
    it('90909090909090909090 → 90', () => {
      // 10 frames of 9 + 0 = 9 each
      expect(service.execute('90909090909090909090')).toBe(90);
    });
  });
});

