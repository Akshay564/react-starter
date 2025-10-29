module.exports = {
  "src/**/*.{jsx,tsx,ts}": ["yarn run lint:fix", "yarn run format:fix"],
  "src/**/*.{html,json}": ["prettier --write"],
};
