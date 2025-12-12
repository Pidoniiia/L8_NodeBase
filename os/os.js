const os = require('os');
require('dotenv').config();

function getOSInfo() {
  console.log('инфа о сиситеме');
  
  const platform = os.platform();
  console.log(`платформа: ${platform}`);
  
  const freeMemGB = (os.freemem() / (1024 ** 3)).toFixed(2);
  console.log(`свободная память: ${freeMemGB} GB`);
  
  console.log(`главная директория: ${os.homedir()}`);
  
  console.log(`имя хоста: ${os.hostname()}`);
  
  console.log('\nсетевые интерфейсы:');
  const networkInterfaces = os.networkInterfaces();
  
  Object.keys(networkInterfaces).forEach(interfaceName => {
    console.log(`интерфейс: ${interfaceName}`);
    
    networkInterfaces[interfaceName].forEach(interface => {
      if (interface.family === 'IPv4' && !interface.internal) {
        console.log(`    IPv4 адрес: ${interface.address}`);
      }
    });
  });
  
  
  return {
    platform: platform,
    freeMemory: freeMemGB,
    homedir: os.homedir(),
    hostname: os.hostname(),
    networkInterfaces: networkInterfaces
  };
}

function checkFreeMemory() {
  const freeMemBytes = os.freemem();
  const freeMemGB = freeMemBytes / (1024 ** 3);
  
  console.log(`свободно: ${freeMemGB.toFixed(2)} GB`);
  console.log(`требуется: 4 GB`);
  
  const requiredGB = 4;
  if (freeMemGB >= requiredGB) {
    console.log(`свободной памяти больше 4 GB`);
    return true;
  } else {
    console.log(`свободной памяти меньше 4 GB`);
    return false;
  }
}

function checkAccessMode() {
  const mode = process.env.MODE || 'user';
  console.log(`Режим доступа: ${mode}`);
  return mode.toLowerCase() === 'admin';
}

function getOSInfoWithAccessCheck() {
  const isAdmin = checkAccessMode();
  
  if (isAdmin) {
    console.log('доступ admin');
    return getOSInfo();
  } else {
    console.log('доступ user');
    console.log(`Платформа: ${os.platform()}`);
    console.log(`Имя хоста: ${os.hostname()}`);
    
    const freeMemPercent = ((os.freemem() / os.totalmem()) * 100).toFixed(1);
    console.log(`Свободно памяти: ${freeMemPercent}%`);
    return null;
  }
}
function main() {
  console.log('анализ ос');
  
  const osInfo = getOSInfoWithAccessCheck();
  
  console.log('\n');
  const hasEnoughMemory = checkFreeMemory();
  
  console.log('\nотчет');
  console.log(`Статус памяти: ${hasEnoughMemory ? 'достаточно' : 'недостаточно'}`);
  console.log(`Режим доступа: ${process.env.MODE || 'user'}`);
  
  if (osInfo) {
    console.log(`Платформа: ${osInfo.platform}`);
    console.log(`Свободная память: ${osInfo.freeMemory} GB`);
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  getOSInfo,
  checkFreeMemory,
  checkAccessMode,
  getOSInfoWithAccessCheck,
  main
};
