class Timer {
  label: string = "Study timer";

  show(): void {
    console.log(`${this.label} is ready.`);
  }
}

new Timer().show();
