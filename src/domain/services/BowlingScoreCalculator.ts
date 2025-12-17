import { injectable } from 'tsyringe';

/**
 * Calculates the score for a bowling game
 * Handles normal frames, strikes and spares
 */
@injectable()
export class BowlingScoreCalculator {
  private readonly TOTAL_FRAMES = 10;

  calculate(rolls: number[]): number {
    let score = 0;
    let rollIndex = 0;

    for (let frame = 0; frame < this.TOTAL_FRAMES; frame++) {
      if (this.isStrike(rolls, rollIndex)) {
        // Strike: 10 + next two rolls as bonus
        score += 10 + this.getStrikeBonus(rolls, rollIndex);
        rollIndex += 1;
      } else if (this.isSpare(rolls, rollIndex)) {
        // Spare: 10 + next roll as bonus
        score += 10 + this.getSpareBonus(rolls, rollIndex);
        rollIndex += 2;
      } else {
        // Normal frame: sum of two rolls
        const firstRoll = rolls[rollIndex] || 0;
        const secondRoll = rolls[rollIndex + 1] || 0;
        score += firstRoll + secondRoll;
        rollIndex += 2;
      }
    }

    return score;
  }

  private isStrike(rolls: number[], rollIndex: number): boolean {
    return rolls[rollIndex] === 10;
  }

  private isSpare(rolls: number[], rollIndex: number): boolean {
    const firstRoll = rolls[rollIndex] || 0;
    const secondRoll = rolls[rollIndex + 1] || 0;
    return firstRoll + secondRoll === 10;
  }

  private getStrikeBonus(rolls: number[], rollIndex: number): number {
    const firstBonus = rolls[rollIndex + 1] || 0;
    const secondBonus = rolls[rollIndex + 2] || 0;
    return firstBonus + secondBonus;
  }

  private getSpareBonus(rolls: number[], rollIndex: number): number {
    return rolls[rollIndex + 2] || 0;
  }
}

