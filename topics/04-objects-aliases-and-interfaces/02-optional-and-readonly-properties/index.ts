type Student = {
  readonly id: number;
  name: string;
  nickname?: string;
};

const student: Student = {
  id: 101,
  name: "Ava",
};

console.log("Student ID:", student.id);
console.log("Nickname:", student.nickname ?? "No nickname yet");
