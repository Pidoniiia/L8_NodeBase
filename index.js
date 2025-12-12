require('dotenv').config();

console.log('=== Информация из .env файла ===');
const fs = require('fs');
const path = require('path');

console.log('Текущая директория:', __dirname);
console.log('Путь к .env:', path.join(__dirname, '.env'));

if (fs.existsSync('.env')) {
  console.log('.env найден');
  const content = fs.readFileSync('.env', 'utf8');
  console.log(content);
} else {
  console.log('.env не обнаружен');
}

console.log(`Имя: ${process.env.FIRST_NAME}`);
console.log(`Фамилия: ${process.env.LAST_NAME}`);
console.log(`Номер группы: ${process.env.GROUP_NUMBER}`);
console.log(`Номер по списку: ${process.env.LIST_NUMBER}`);

const listNumber = process.env.LIST_NUMBER || 'не указан';
console.log(`Номер по списку: ${listNumber}`);

console.log('\nВсе переменные окружения системы и из .env:');
console.log('Доступные переменные:', Object.keys(process.env).length);