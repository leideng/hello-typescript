function printSettings(settings: { theme: string; fontSize: number }): void {
  console.log(`Theme: ${settings.theme}`);
  console.log(`Font size: ${settings.fontSize}`);
}

const pageSettings = {
  theme: "light",
  fontSize: 16,
};

printSettings(pageSettings);
