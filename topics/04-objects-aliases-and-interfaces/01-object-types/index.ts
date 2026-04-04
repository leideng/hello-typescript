const profile: { name: string; age: number } = {
  name: "Sora",
  age: 32,
};

function describeProfile(user: { name: string; age: number }): string {
  return `${user.name} is ${user.age} years old.`;
}

console.log(describeProfile(profile));
