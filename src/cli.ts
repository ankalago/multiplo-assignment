#!/usr/bin/env node
import 'reflect-metadata';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { container } from './infrastructure/di/container';
import { CliAdapter } from './infrastructure/adapters/cli';

const argv = yargs(hideBin(process.argv))
  .usage('Usage: $0 <sequence>')
  .command('$0 <sequence>', 'Calculate bowling score from a sequence', (yargs) => {
    return yargs.positional('sequence', {
      describe: 'Bowling sequence (e.g., "XXXXXXXXXXXX" for perfect game)',
      type: 'string',
      demandOption: true,
    });
  })
  .example('$0 XXXXXXXXXXXX', 'Perfect game - outputs 300')
  .example('$0 5/5/5/5/5/5/5/5/5/5/5', 'All spares with 5 - outputs 150')
  .example('$0 12345123451234512345', 'Normal game - outputs 60')
  .help('h')
  .alias('h', 'help')
  .parseSync();

const cliAdapter = container.resolve(CliAdapter);
cliAdapter.run(argv.sequence as string);

