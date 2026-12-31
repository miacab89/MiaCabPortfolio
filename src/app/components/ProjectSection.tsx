interface ProjectSectionProps {
  title: string;
  summary: string;
  tech: string[];
  /** Deployed app to embed. Leave out if the project isn't live. */
  liveUrl?: string;
  /** Tailwind height classes for the embed. Another site's page can't resize its own frame. */
  frameHeight?: string;
  /** Browser features the embed may ask to use, e.g. "geolocation". */
  allow?: string;
  /** Leave out for private repositories, since visitors would get a 404. */
  repoUrl?: string;
}

const linkStyle = "underline underline-offset-4 hover:text-white";

export function ProjectSection({ title, summary, tech, liveUrl, frameHeight = "h-[800px]", allow, repoUrl }: ProjectSectionProps) {
  return (
    <section className="flex w-full max-w-5xl flex-col gap-6 text-slate-200">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p>{summary}</p>
        <p className="text-sm text-slate-400">Built with {tech.join(", ")}</p>
        <div className="flex gap-6 text-sm">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>Open in new tab</a>
          )}
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>View source</a>
          )}
        </div>
      </div>
      {liveUrl ? (
        <iframe
          src={liveUrl}
          title={`${title} live app`}
          allow={allow}
          className={`${frameHeight} w-full rounded-xl border border-slate-400 bg-white`}
        />
      ) : (
        <p className="rounded-xl border border-slate-600 p-8 text-center text-slate-400">
          This project is in progress, so there is no live demo yet.
        </p>
      )}
    </section>
  );
}
