import { slugify } from "./slug";

console.log(slugify("Straße"));
console.log(slugify("Łódź"));
console.log(slugify("日本語") || "(empty)");
