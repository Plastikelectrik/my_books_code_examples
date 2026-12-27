export function slugify(title: string): string {
  return title
    .normalize("NFD") // separates letters from accents
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
