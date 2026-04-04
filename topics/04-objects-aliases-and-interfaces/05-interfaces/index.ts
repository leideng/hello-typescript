interface Teacher {
  name: string;
  subject: string;
}

const teacher: Teacher = {
  name: "Mr. Lee",
  subject: "science",
};

console.log(`${teacher.name} teaches ${teacher.subject}.`);
