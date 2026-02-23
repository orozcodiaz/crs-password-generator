const fs = require('fs');
const path = require('path');

// Fallback word list (short, readable words) when no external list is used
const DEFAULT_WORDS = [
  'apple', 'river', 'cloud', 'storm', 'house', 'mouse', 'light', 'night',
  'water', 'stone', 'forest', 'shadow', 'summer', 'winter', 'spring', 'autumn',
  'castle', 'garden', 'silver', 'golden', 'mountain', 'valley', 'meadow',
  'sunset', 'sunrise', 'thunder', 'crystal', 'dragon', 'phoenix', 'falcon',
  'tiger', 'eagle', 'ocean', 'island', 'harbor', 'sailor', 'pirate', 'treasure',
  'secret', 'mystic', 'cosmic', 'stellar', 'lunar', 'solar', 'frost', 'flame',
  'ember', 'blaze', 'breeze', 'cascade', 'horizon', 'voyage', 'legacy'
];

let wordList = null;

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function loadWordList() {
  if (wordList) return wordList;
  const listPath = path.join(__dirname, 'english.txt');
  try {
    if (fs.existsSync(listPath)) {
      const content = fs.readFileSync(listPath, 'utf8');
      const words = content
        .split(/\s+/)
        .map(w => w.trim().toLowerCase())
        .filter(w => w.length >= 4 && w.length <= 10 && /^[a-z]+$/.test(w));
      if (words.length >= 2) {
        wordList = words;
        return wordList;
      }
    }
  } catch (_) {}
  wordList = DEFAULT_WORDS;
  return wordList;
}

function randomInt(max) {
  return Math.floor(Math.random() * max);
}

/**
 * Generates a password in the format: Word1Word2##!
 * - Two words, each capitalized on the first letter
 * - Two digits (0-9)
 * - Exclamation mark at the end
 * @returns {string} Password like "CuseyHusey34!"
 */
function generatePassword() {
  const words = loadWordList();
  const first = words[randomInt(words.length)];
  let second = words[randomInt(words.length)];
  while (second === first) {
    second = words[randomInt(words.length)];
  }
  const n1 = randomInt(10);
  const n2 = randomInt(10);
  return capitalize(first) + capitalize(second) + n1 + n2 + '!';
}

module.exports = { generatePassword };
