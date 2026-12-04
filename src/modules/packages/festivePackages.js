// Match only the API's festive field, never a package title or description.
export function festiveTags(value) {
  const normalized = (Array.isArray(value) ? value.join(" ") : typeof value === "string" ? value : "")
    .toLowerCase().replace(/[_\-]+/g, " ");
  return {
    christmas: /\b(christmas|xmas)\b/.test(normalized),
    newYear: /\bnew\s*year(?:s|'s)?\b/.test(normalized),
  };
}

export function isFestivePackage(pkg, celebration = "all") {
  const tags = festiveTags(pkg?.festive);
  return celebration === "christmas" ? tags.christmas
    : celebration === "new-year" ? tags.newYear
      : tags.christmas || tags.newYear;
}

// Scan every catalogue page: filtering just page 1 can hide festive packages.
export async function fetchFestivePackages(request, signal) {
  const matches = new Map();
  let page = 1;
  let more = true;
  while (more) {
    const { data } = await request("/api/package/packages/", {
      params: { page, page_size: 100 }, signal,
    });
    const rows = Array.isArray(data) ? data : data?.data ?? data?.results;
    if (!Array.isArray(rows)) throw new Error("Invalid package catalogue response");
    rows.filter(pkg => isFestivePackage(pkg)).forEach(pkg => {
      matches.set(pkg.id ?? pkg.slug, pkg);
    });
    const totalPages = Number(data?.total_pages) || Math.ceil(Number(data?.count || 0) / 100);
    more = Boolean(data?.next) || page < totalPages;
    if (more && rows.length === 0) throw new Error("Incomplete package catalogue response");
    page += 1;
  }
  return [...matches.values()];
}
