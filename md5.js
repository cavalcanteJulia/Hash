const crypto = require('crypto');

// Texto a ser criptografado
const textoOriginal = 'Minha senha secreta 123';

// Criando o hash com algoritmo MD5
const hash = crypto.createHash('md5');

// Atualizando o hash com o texto
hash.update(textoOriginal);

// Gerando o hash em hexadecimal
const hashGerado = hash.digest('hex');

console.log(`O hash MD5 para "${textoOriginal}" é: ${hashGerado}`);
