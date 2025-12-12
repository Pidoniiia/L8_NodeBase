const bcrypt = require('bcrypt');

async function hashPasswords() {
  console.log('Хеширование 13 паролей...');
  
  const passwords = [
    "password1", "password2", "password3", "password4", "password5",
    "password6", "password7", "password8", "password9", "password10",
    "password11", "password12", "password13"
  ];
  
  for (let i = 0; i < passwords.length; i++) {
    const start = Date.now();
    const hash = await bcrypt.hash(passwords[i], 10);
    const end = Date.now();
    const time = end - start;
    
    console.log(`Пароль ${i + 1}: ${time} мс`);
  }
}

hashPasswords().catch(console.error);