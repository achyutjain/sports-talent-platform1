const crypto = require('crypto')
const KEY = Buffer.from(process.env.ENCRYPTION_KEY_BASE64 || '', 'base64')
if (KEY.length !== 32) console.warn('ENCRYPTION_KEY must be 32 bytes base64')

function encrypt(text) {
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', KEY, iv)
  const enc = Buffer.concat([cipher.update(String(text), 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  return Buffer.concat([iv, tag, enc]).toString('base64')
}

function decrypt(payload) {
  const data = Buffer.from(payload, 'base64')
  const iv = data.slice(0, 12)
  const tag = data.slice(12, 28)
  const text = data.slice(28)
  const decipher = crypto.createDecipheriv('aes-256-gcm', KEY, iv)
  decipher.setAuthTag(tag)
  const out = Buffer.concat([decipher.update(text), decipher.final()])
  return out.toString('utf8')
}

module.exports = { encrypt, decrypt }
