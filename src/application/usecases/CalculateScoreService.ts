import { injectable, inject } from 'tsyringe';
import { CalculateScoreUseCase } from '../ports/in';
import { SequenceParser, BowlingScoreCalculator } from '../../domain/services';

/**
 * Application service that orchestrates the bowling score calculation
 */
@injectable()
export class CalculateScoreService implements CalculateScoreUseCase {
  constructor(
    @inject(SequenceParser) private readonly parser: SequenceParser,
    @inject(BowlingScoreCalculator) private readonly calculator: BowlingScoreCalculator
  ) {}

  execute(sequence: string): number {
    const rolls = this.parser.parse(sequence);
    return this.calculator.calculate(rolls);
  }
}

