// Función 1 — maskEmail(email)
function maskEmail(email) {
  if (!email.includes('@')) {
    throw new Error('El email debe contener @');
  }
  
  const [user, domain] = email.split('@');
  
  if (user.length <= 1) {
    return email;
  }
  
  const firstChar = user[0];
  const lastChar = user[user.length - 1];
  const masked = '*'.repeat(user.length - 2);
  
  return `${firstChar}${masked}${lastChar}@${domain}`;
}

// Función 2 — reverseWords(sentence)
function reverseWords(sentence) {
  if (!sentence || sentence.trim() === '') {
    return '';
  }
  
  return sentence.trim().split(/\s+/).reverse().join(' ');
}

// Función 3 — extractHashtags(text)
function extractHashtags(text) {
  const matches = text.match(/#\w+/g);
  return matches || [];
}

module.exports = { maskEmail, reverseWords, extractHashtags };
