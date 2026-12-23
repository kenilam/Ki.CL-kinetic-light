// Built, every module sits in client/assets/, two levels below the unit's files/; Vite would
// resolve a literal here at build time. On its own dev server the unit is the site's root.
const RELATIVE = '../../files/';
const FILES = import.meta.env.DEV
  ? '/files/'
  : new URL(RELATIVE, import.meta.url).href;

const toFile = (name: string) => {
  return `${FILES}${name}`;
};

export { toFile };
