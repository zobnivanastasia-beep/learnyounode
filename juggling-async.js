const http = require('http');

const results = [];
let count = 0;

function printResults() {
  for (let i = 0; i < 3; i++) {
    console.log(results[i]);
  }
}

function getData(index) {
  http.get(process.argv[2 + index], response => {
    let data = '';
    response.setEncoding('utf8');

    response.on('data', chunk => data += chunk);

    response.on('end', () => {
      results[index] = data;
      count++;

      if (count === 3) printResults();
    });
  });
}

for (let i = 0; i < 3; i++) {
  getData(i);
}