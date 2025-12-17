import 'reflect-metadata';
import { BowlingScoreCalculator } from '../../../src/domain/services/BowlingScoreCalculator';

describe('BowlingScoreCalculator', () => {
  let calculator: BowlingScoreCalculator;

  beforeEach(() => {
    calculator = new BowlingScoreCalculator();
  });

  describe('calculate - normal frames', () => {
    it('should calculate score for all zeros', () => {
      // 20 zeros = 0 points
      const rolls = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      expect(calculator.calculate(rolls)).toBe(0);
    });

    it('should calculate score for sequence 12345123451234512345 = 60', () => {
      // Frame 1: 1+2=3, Frame 2: 3+4=7, Frame 3: 5+1=6, Frame 4: 2+3=5, Frame 5: 4+5=9
      // Frame 6: 1+2=3, Frame 7: 3+4=7, Frame 8: 5+1=6, Frame 9: 2+3=5, Frame 10: 4+5=9
      // Total: 3+7+6+5+9+3+7+6+5+9 = 60
      const rolls = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5];
      expect(calculator.calculate(rolls)).toBe(60);
    });

    it('should calculate score for all ones', () => {
      // 20 ones = 20 points
      const rolls = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      expect(calculator.calculate(rolls)).toBe(20);
    });
  });

  describe('calculate - strikes', () => {
    it('should calculate score for a single strike followed by normal rolls', () => {
      // Strike (10) + bonus (3+4) = 17, then 3+4=7, rest zeros
      // Frame 1: 10 + 3 + 4 = 17
      // Frame 2: 3 + 4 = 7
      // Frames 3-10: 0
      // Total: 17 + 7 = 24
      const rolls = [10, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      expect(calculator.calculate(rolls)).toBe(24);
    });

    it('should calculate score for two consecutive strikes', () => {
      // Frame 1: 10 + 10 + 3 = 23
      // Frame 2: 10 + 3 + 4 = 17
      // Frame 3: 3 + 4 = 7
      // Frames 4-10: 0
      // Total: 23 + 17 + 7 = 47
      const rolls = [10, 10, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      expect(calculator.calculate(rolls)).toBe(47);
    });

    it('should calculate perfect game (12 strikes) = 300', () => {
      // All strikes: 10 frames * 30 points = 300
      const rolls = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10];
      expect(calculator.calculate(rolls)).toBe(300);
    });
  });
});

