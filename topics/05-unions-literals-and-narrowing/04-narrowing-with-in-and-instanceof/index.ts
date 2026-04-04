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
