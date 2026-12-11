// Vite turns every SVG in this folder into a URL we can look up by file name.
// (The JSON only stores the file name, e.g. "product-ai-writing.svg".)
const icons = import.meta.glob('../assets/svg/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const getIcon = (fileName) => icons[`../assets/svg/${fileName}`];

export default getIcon;
