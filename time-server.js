const net = require('net');

function pad(n) {
  return n < 10 ? '0' + n : n;
}

const server = net.createServer(socket => {
  const date = new Date();

  const result =
    date.getFullYear() + '-' +
    pad(date.getMonth() + 1) + '-' +
    pad(date.getDate()) + ' ' +
    pad(date.getHours()) + ':' +
    pad(date.getMinutes()) + '\n';

  socket.end(result);
});

server.listen(process.argv[2]);