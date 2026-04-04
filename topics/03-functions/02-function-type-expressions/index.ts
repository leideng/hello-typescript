type StringTransformer = (text: string) => string;

const whisper: StringTransformer = (text) => text.toLowerCase();
const shout: StringTransformer = (text) => text.toUpperCase();

function applyTransform(message: string, transform: StringTransformer) {
  console.log(transform(message));
}

applyTransform("Hello", whisper);
applyTransform("Hello", shout);
