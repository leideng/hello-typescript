# Narrowing with in and instanceof

## What this project teaches

- That the `in` operator lets TypeScript narrow down which object shape is present.
- That `instanceof` works with classes to guarantee the right runtime prototype.
- How combining both keeps simple runtime checks working without extra type assertions.

## Run the project

From this project folder, run:

```bash
npm install
npm run build
npm run start
```

## Important TypeScript syntax

- `if ("text" in item)` narrows to the object that has a `text` property.
- `item instanceof Photo` narrows the union to the `Photo` class branch.

## Key code explanation

```ts
class Photo {
  constructor(public width: number, public height: number) {}
}

type MediaItem = { kind: "note"; text: string } | Photo;

function summarize(item: MediaItem) {
  if ("text" in item) {
    console.log("Note:", item.text);
  } else if (item instanceof Photo) {
    console.log(`Photo size: ${item.width}x${item.height}`);
  }
}

summarize({ kind: "note", text: "Study map" });
summarize(new Photo(800, 600));
```

- Key line 1: The `Photo` class gives `instanceof` something to check.
- Key line 6: `MediaItem` uses a discriminated object and the `Photo` class, so the union mixes plain objects and class instances.
- Key lines 8‑14: The `if ("text" in item)` branch handles the note, while `instanceof Photo` targets the class instance safely.
- Key lines 16‑17: Calling `summarize` with both shapes shows each branch runs without extra casts.

## Expected output

```text
Note: Study map
Photo size: 800x600
```

## Common beginner mistakes

- Checking `item.text` directly without verifying it exists, which confuses the compiler.
- Trying to import `instanceof` for interfaces (it only works with classes).
- Forgetting to keep the class constructor parameters `public` so their values stay accessible.
