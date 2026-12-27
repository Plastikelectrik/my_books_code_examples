import settings from "./settings.toml";
import raw from "./settings.toml" with { type: "text" };

console.log(settings.name, settings.limits.maxTitle);
console.log(raw.split("\n").length, "lines");
