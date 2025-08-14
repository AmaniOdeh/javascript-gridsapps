const toolbox = {
  toTitleCase(str) {
    return str.replace(/\w\S*/g, s => s[0].toUpperCase() + s.slice(1).toLowerCase());
  },
  isEmail(str) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str); },
};
export default toolbox;