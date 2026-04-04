type Action = "name" | "age";
type EventName = `${Action}Changed`;

const firstEvent: EventName = "nameChanged";
const secondEvent: EventName = "ageChanged";

console.log(firstEvent);
console.log(secondEvent);
