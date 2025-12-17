/**
 * Custom error for bowling-related errors
 */
export class BowlingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BowlingError';
  }
}

