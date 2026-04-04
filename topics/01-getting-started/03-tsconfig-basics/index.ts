interface Lesson {
  title: string;
  ready: boolean;
}

const lesson: Lesson = {
  title: "tsconfig basics",
  ready: true,
};

function reportStatus(item: Lesson): string {
  const status = item.ready ? "ready" : "still working";
  return `${item.title} is ${status} to build.`;
}

console.log(reportStatus(lesson));
