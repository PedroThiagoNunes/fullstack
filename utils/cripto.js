const crypto = require('crypto');
const { buffer } = require('stream/consumers');

const gerarHash = (senha) => {
   const salt = crypto.randomBytes(16).toString('hex');
   const hash = crypto.scryptSync(senha, salt, 64).toString('hex');
   return `${salt}:${hash}`;
};

const verificarSenha = (senha, senhaSalva) => {
    const [salt, hash] = senhaSalva.split(':');
    const hashSalvo = buffer.from(hash)
    const novaHash = crypto.scryptSync(senha, salt, 64).toString('hex');
    return crypto.timingSafeEqual(novaHash, hashSalvo);
};

module.exports = {
    gerarHash,
    verificarSenha
}