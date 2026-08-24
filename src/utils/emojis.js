const emojiModules = import.meta.glob(
  '../assets/emojis/*.{png,jpg,jpeg,webp,svg,avif}',
  { eager: true, query: '?url', import: 'default' }
);

const normalizeAssetName = (value) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/\.[^.]+$/, '')
  .replace(/[^a-z0-9]+/g, '');

const emojis = Object.entries(emojiModules).map(([path, src]) => ({
  name: normalizeAssetName(path.split('/').pop()),
  src,
}));

export function findEmoji(...names) {
  const terms = names.map(normalizeAssetName);
  return emojis.find(({ name }) => terms.some((term) => name.includes(term)))?.src;
}
