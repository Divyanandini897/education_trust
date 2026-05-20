import en from './en';
import te from './te';

const translations = { en, te };

export const t = (language, key) => {
  const keys = key.split('.');
  let result = translations[language];
  for (const k of keys) {
    result = result?.[k];
  }
  return result || key;
};

export default translations;
