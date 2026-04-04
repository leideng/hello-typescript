type Profile = {
  name: string;
  city?: string;
};

const draft: Partial<Profile> = { name: "Ava" };
const complete: Required<Profile> = { name: "Ava", city: "Seoul" };
const locked: Readonly<Profile> = complete;

console.log(draft.name);
console.log(locked.city);
