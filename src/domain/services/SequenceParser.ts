import { injectable } from 'tsyringe';

/**
 * Parses a bowling sequence string into an array of pin values
 * Symbols: 0-9 for pins knocked down
 */
@injectable()
export class SequenceParser {
  parse(sequence: string): number[] {
    const rolls: number[] = [];

    for (let i = 0; i < sequence.length; i++) {
      const char = sequence[i];

      // Handle numeric values (0-9)
      if (char >= '0' && char <= '9') {
        rolls.push(parseInt(char, 10));
      }
    }

    return rolls;
  }
}
