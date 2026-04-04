"use strict";
function printSettings(settings) {
    console.log(`Theme: ${settings.theme}`);
    console.log(`Font size: ${settings.fontSize}`);
}
const pageSettings = {
    theme: "light",
    fontSize: 16,
};
printSettings(pageSettings);
