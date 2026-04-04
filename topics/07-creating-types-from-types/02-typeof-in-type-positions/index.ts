const settings = {
  theme: "dark",
  fontSize: 16,
};

type Settings = typeof settings;

const savedSettings: Settings = {
  theme: "dark",
  fontSize: 16,
};

console.log(savedSettings.theme);
