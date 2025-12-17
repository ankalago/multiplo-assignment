import 'reflect-metadata';
import { container } from 'tsyringe';
import { SequenceParser, BowlingScoreCalculator } from '../../domain/services';
import { CalculateScoreService } from '../../application/usecases';
import { CalculateScoreUseCase } from '../../application/ports/in';
import { CliAdapter } from '../adapters/cli';

// Register domain services
container.registerSingleton(SequenceParser);
container.registerSingleton(BowlingScoreCalculator);

// Register application services
container.registerSingleton<CalculateScoreUseCase>('CalculateScoreUseCase', CalculateScoreService);

// Register adapters
container.registerSingleton(CliAdapter);

export { container };

