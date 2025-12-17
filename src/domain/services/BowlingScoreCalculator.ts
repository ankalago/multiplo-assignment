import { injectable } from 'tsyringe';

/**
 * Calculates the score for a bowling game
 * Handles normal frames (no strikes or spares yet)
 */
@injectable()
export class BowlingScoreCalculator {
  private readonly TOTAL_FRAMES = 10;

  calculate(rolls: number[]): number {
    let score = 0;
    let rollIndex = 0;

    for (let frame = 0; frame < this.TOTAL_FRAMES; frame++) {
      const firstRoll = rolls[rollIndex] || 0;
      const secondRoll = rolls[rollIndex + 1] || 0;

      // Normal frame: sum of two rolls
      score += firstRoll + secondRoll;
      rollIndex += 2;
    }

    return score;
  }
}

