/** "https://twitter.com/name" -> "name", or the site's address when the link has no user name. */
export function socialName(url) {
  const { hostname, pathname } = new URL(url);
  return pathname.split("/").filter(Boolean).at(-1) ?? hostname.replace(/^www\./, "");
}
