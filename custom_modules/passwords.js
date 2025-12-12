require('dotenv').config();
const bcrypt = require('bcrypt');

const passwords = [
  "RandomPasswordXZ123",
  "Pivko123123",
  "qwerty123456",
  "o4enSl0>|<niyP@r011",
  "SSSSASDASACVSDVcscsfewf",
  "111221_911_213",
  "!!32dsf32rewfads",
  "dvafvsdsdaagdcfwefdas",
  "1decabria_i_ia_3to_delau",
  "MOduliJSparolw132erfd",
  "PIVOOOOOOOOOOO132",
  "fendermustangforever",
  "yraposledniyparol!"
];

async function measureHashTime(password, saltRounds = 10) {
  const startTime = process.hrtime();
  
  const hash = await bcrypt.hash(password, saltRounds);
  const endTime = process.hrtime(startTime);
  const timeInMs = (endTime[0] * 1000) + (endTime[1] / 1000000);
  
  return {
    password: password,
    hash: hash,
    time: timeInMs
  };
}

async function hashMultiplePasswords() {
  console.log('Хеширование 13 паролей с использованием bcrypt\n');
  
  const results = [];
  let totalTime = 0;
  
  for (let i = 0; i < passwords.length; i++) {
    const password = passwords[i];
    
    const result = await measureHashTime(password);
    results.push(result);
    totalTime += result.time;
    
    console.log(`Пароль ${i + 1}: "${password.substring(0, 15)}${password.length > 15 ? '...' : ''}"`);
    console.log(`Время хеширования: ${result.time.toFixed(3)} мс`);
  }
  
  console.log('\nСтатистика:');
  console.log(`Общее время: ${totalTime.toFixed(3)} мс`);
  console.log(`Среднее время на пароль: ${(totalTime / results.length).toFixed(3)} мс`);
  
  const fastest = results.reduce((min, r) => r.time < min.time ? r : min, results[0]);
  const slowest = results.reduce((max, r) => r.time > max.time ? r : max, results[0]);
  
  console.log(`\nСамый быстрый: "${fastest.password.substring(0, 15)}${fastest.password.length > 15 ? '...' : ''}" - ${fastest.time.toFixed(3)} мс`);
  console.log(`Самый медленный: "${slowest.password.substring(0, 15)}${slowest.password.length > 15 ? '...' : ''}" - ${slowest.time.toFixed(3)} мс`);
  
  console.log('\nВывод о времени:');
  console.log('Время хеширования паролей варьируется из-за особенностей алгоритма bcrypt');
  console.log('Bcrypt специально разработан для медленного хеширования ');
  
  return results;
}

async function main() {
  await hashMultiplePasswords();
}

if (require.main === module) {
  main();
}

module.exports = {
  hashMultiplePasswords,
  measureHashTime,
  passwords
};