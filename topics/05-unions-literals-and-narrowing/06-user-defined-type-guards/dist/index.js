"use strict";
function isCat(pet) {
    return pet.kind === "cat";
}
function describePet(pet) {
    if (isCat(pet)) {
        console.log(`Cat with ${pet.lives} lives left`);
        return;
    }
    console.log(`Dog is friendly: ${pet.friendly}`);
}
describePet({ kind: "cat", lives: 9 });
describePet({ kind: "dog", friendly: true });
