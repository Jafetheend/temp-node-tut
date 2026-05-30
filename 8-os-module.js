const os = require('os');

const user = os.userInfo();
console.log(user);

console.log(`the systme uptime is ${os.uptime()} in seconds`);

const currentos = {
  name: os.type(),
  release: os.release(),
  totalmemory: os.totalmem(),
  freememory: os.freemem()
}

console.log(currentos);