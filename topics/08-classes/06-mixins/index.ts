type Constructor = new (...args: any[]) => {};

function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    createdAt = "2026-04-04";
  };
}

class Note {}

const TimestampedNote = Timestamped(Note);
console.log(new TimestampedNote().createdAt);
