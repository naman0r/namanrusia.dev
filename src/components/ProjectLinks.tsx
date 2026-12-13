import type { Project } from "@/content/projects";

async function GitHubStars({ href }: { href: string }) {
  let stars: number;
  try {
    const res = await fetch(`https://api.github.com/repos${new URL(href).pathname}`, {
      headers: { "User-Agent": "namanrusia.dev" },
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return null;
    stars = (await res.json()).stargazers_count;
    if (typeof stars !== "number") return null;
  } catch {
    return null;
  }
  return (
    <span className="border-l border-line pl-2.5 font-mono tabular-nums">
      {stars.toLocaleString("en-US")}<span className="sr-only"> stars</span>
    </span>
  );
}

export function ProjectLinks({ links }: { links: Project["links"] }) {
  return (
    <ul className="flex flex-wrap items-center gap-3">
      {links.map((link, i) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={
              link.showStars
                ? "relative flex items-center gap-2.5 border-2 border-line bg-coal px-3 py-1.5 text-sm text-bone hover:border-coin"
                : i === 0
                  ? "relative block bg-accent px-4 py-2 text-sm text-ink shadow-[3px_3px_0_0_var(--color-bone)] hover:-translate-y-px"
                  : "relative block border-2 border-line px-4 py-1.5 text-sm text-bone hover:border-bone"
            }
          >
            {link.showStars && <span aria-hidden className="text-lg leading-none text-coin">★</span>}
            {link.label}
            {link.showStars ? <GitHubStars href={link.href} /> : " ↗"}
          </a>
        </li>
      ))}
    </ul>
  );
}
