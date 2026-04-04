type Task = {
  title: string;
  done: boolean;
};

type Flags<T> = {
  [K in keyof T]: boolean;
};

const taskFlags: Flags<Task> = {
  title: true,
  done: false,
};

console.log(taskFlags.title);
console.log(taskFlags.done);
