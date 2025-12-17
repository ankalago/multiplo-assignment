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

  describe('calculate - spares', () => {
    it('should calculate score for a single spare followed by normal rolls', () => {
      // Frame 1: 5 + 5 (spare) + 3 (bonus) = 13
      // Frame 2: 3 + 4 = 7
      // Frames 3-10: 0
      // Total: 13 + 7 = 20
      const rolls = [5, 5, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      expect(calculator.calculate(rolls)).toBe(20);
    });

    it('should calculate score for all 5/ spares = 150', () => {
      // 5/5/5/5/5/5/5/5/5/5/5 → 150
      // Each frame: 10 + 5 (bonus) = 15
      // 10 frames * 15 = 150
      const rolls = [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5];
      expect(calculator.calculate(rolls)).toBe(150);
    });

    it('should calculate score for spare followed by strike', () => {
      // Frame 1: 5 + 5 (spare) + 10 (bonus) = 20
      // Frame 2: 10 + 0 + 0 = 10
      // Frames 3-10: 0
      // Total: 20 + 10 = 30
      const rolls = [5, 5, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      expect(calculator.calculate(rolls)).toBe(30);
    });
  });

  describe('calculate - 10th frame bonus', () => {
    it('should calculate 10th frame with spare and bonus roll', () => {
      // Frames 1-9: all zeros (0 points)
      // Frame 10: 5 + 5 (spare) + 5 (bonus) = 15
      // Total: 15
      const rolls = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 5];
      expect(calculator.calculate(rolls)).toBe(15);
    });

    it('should calculate 10th frame with strike and two bonus rolls', () => {
      // Frames 1-9: all zeros (0 points)
      // Frame 10: 10 + 3 + 4 = 17
      // Total: 17
      const rolls = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 3, 4];
      expect(calculator.calculate(rolls)).toBe(17);
    });

    it('should calculate 10th frame with three strikes', () => {
      // Frames 1-9: all zeros (0 points)
      // Frame 10: 10 + 10 + 10 = 30
      // Total: 30
      const rolls = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10];
      expect(calculator.calculate(rolls)).toBe(30);
    });

    it('should calculate 10th frame spare after strike with bonus', () => {
      // Frames 1-9: all zeros (0 points)
      // Frame 10: 10 + 5 + 5 = 20
      // Total: 20
      const rolls = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 5, 5];
      expect(calculator.calculate(rolls)).toBe(20);
    });

    it('should calculate 10th frame normal rolls without bonus', () => {
      // Frames 1-9: all zeros (0 points)
      // Frame 10: 3 + 6 = 9
      // Total: 9
      const rolls = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 6];
      expect(calculator.calculate(rolls)).toBe(9);
    });
  });
});

