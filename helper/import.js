const fs = require('fs');

function readLines(path) {
  return fs.readFileSync(path, 'utf8')
    .split(/\r?\n/)
    .filter(line => line.length > 0);
}

module.exports = { readLines: () => { return readLines(process.argv[2])} };