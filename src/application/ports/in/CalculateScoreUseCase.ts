/**
 * Input port for calculating bowling score
 */
export interface CalculateScoreUseCase {
  execute(sequence: string): number;
}

