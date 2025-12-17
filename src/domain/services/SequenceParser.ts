import { injectable } from 'tsyringe';
import { BowlingError } from '../errors';

/**
 * Parses a bowling sequence string into an array of pin values
 * Symbols: 0-9 for pins knocked down, X for strike (10 pins), / for spare, - for miss (0 pins)
 */
@injectable()
export class SequenceParser {
  parse(sequence: string): number[] {
    this.validateSequence(sequence);

    const rolls: number[] = [];

    for (let i = 0; i < sequence.length; i++) {
      const char = sequence[i];

      // Handle strike
      if (char === 'X' || char === 'x') {
        rolls.push(10);
      }
      // Handle spare: completes the frame to 10 pins
      else if (char === '/') {
        const previousRoll = rolls.length > 0 ? rolls[rolls.length - 1] : 0;
        rolls.push(10 - previousRoll);
      }
      // Handle miss (gutter ball)
      else if (char === '-') {
        rolls.push(0);
      }
      // Handle numeric values (0-9)
      else if (char >= '0' && char <= '9') {
        rolls.push(parseInt(char, 10));
      }
    }

    return rolls;
  }

  private validateSequence(sequence: string): void {
    // Check for empty sequence
    if (!sequence || sequence.trim().length === 0) {
      throw new BowlingError('Sequence cannot be empty');
    }

    // Check for invalid characters
    const validChars = /^[0-9Xx/\-]+$/;
    if (!validChars.test(sequence)) {
      throw new BowlingError('Sequence contains invalid characters. Valid characters: 0-9, X, /, -');
    }

    // Check for spare at the beginning
    if (sequence[0] === '/') {
      throw new BowlingError('Sequence cannot start with a spare (/)');
    }

    // Check for consecutive spares
    if (sequence.includes('//')) {
      throw new BowlingError('Sequence cannot have consecutive spares (//)');
    }

    // Check for spare after strike
    for (let i = 1; i < sequence.length; i++) {
      if (sequence[i] === '/' && (sequence[i - 1] === 'X' || sequence[i - 1] === 'x')) {
        throw new BowlingError('Spare cannot follow a strike');
      }
    }
  }
}
