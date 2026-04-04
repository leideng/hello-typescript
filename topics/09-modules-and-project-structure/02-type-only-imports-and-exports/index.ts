import type { User } from "./models";
import { defaultUser } from "./models";

const user: User = defaultUser;
console.log(user.name);
