interface NamedPerson {
  name: string;
}

interface StudentContact extends NamedPerson {
  email: string;
}

type HasGrade = {
  grade: number;
};

const report: StudentContact & HasGrade = {
  name: "Lina",
  email: "lina@example.com",
  grade: 5,
};

console.log(`${report.name} | ${report.email} | grade ${report.grade}`);
