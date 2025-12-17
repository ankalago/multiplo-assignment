import { injectable, inject } from 'tsyringe';
import { CalculateScoreUseCase } from '../../../application/ports/in';

/**
 * CLI Adapter for the bowling score calculator
 */
@injectable()
export class CliAdapter {
  constructor(
    @inject('CalculateScoreUseCase') private readonly calculateScoreUseCase: CalculateScoreUseCase
  ) {}

  run(sequence: string): void {
    try {
      const score = this.calculateScoreUseCase.execute(sequence);
      console.log(`Score: ${score}`);
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
      } else {
        console.error('An unexpected error occurred');
      }
      process.exit(1);
    }
  }
}

