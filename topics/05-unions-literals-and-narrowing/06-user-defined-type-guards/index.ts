type Cat = { kind: "cat"; lives: number };
type Dog = { kind: "dog"; friendly: boolean };
type Pet = Cat | Dog;

function isCat(pet: Pet): pet is Cat {
  return pet.kind === "cat";
}

function describePet(pet: Pet): void {
  if (isCat(pet)) {
    console.log(`Cat with ${pet.lives} lives left`);
    return;
  }

  console.log(`Dog is friendly: ${pet.friendly}`);
}

describePet({ kind: "cat", lives: 9 });
describePet({ kind: "dog", friendly: true });
