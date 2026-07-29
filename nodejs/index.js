import { Command } from 'commander';
import fs from 'fs';
const program = new Command();

program
    .name('string-util')
    .description('CLI to some JavaScript string utilities')
    .version('0.8.0');

program.command('count')
    .description('Count the number of lines in any file')
    .argument('<file>', 'file to count')
    .option('--first', 'display just the first substring')
    .action((file) => {
        fs.readFile(file, 'utf-8', (err, data) => {
            if (err) {
                console.log(err)
            } else {
                const lines = data.split('\n').length;
                console.log(`There are ${lines} lines in ${file}`)
            }
        })
    })

program.parse();