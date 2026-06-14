import ImageCarousel from "./ImageCarousel";

function ProjectCard({ image, title, description, techs = [], codeLink, liveLink, index = 0, coverImage, isEducational = false, institution, year, screenshots }) {
  const hasCode = codeLink && codeLink !== "#";
  const hasLive = liveLink && liveLink !== "#";

  return (
    <div className="group relative w-full h-full rounded-3xl overflow-hidden flex flex-col lg:flex-row bg-white dark:bg-gray-900 shadow-2xl shadow-gray-200/50 dark:shadow-black/40 transition-all duration-500 hover:shadow-blue-200/40 dark:hover:shadow-blue-900/25">

      {/* Subtle animated border */}
      <div className="absolute inset-0 rounded-3xl ring-1 ring-gray-200/70 dark:ring-gray-700/50 group-hover:ring-blue-300/60 dark:group-hover:ring-blue-600/40 transition-all duration-500 pointer-events-none z-20" />

      {/* ── LEFT / TOP visual panel ── */}
      <div className="relative lg:w-[45%] flex-shrink-0 min-h-[220px] lg:min-h-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-slate-100 dark:from-blue-950/60 dark:via-indigo-950/40 dark:to-gray-900">

        {screenshots && screenshots.length > 0 ? (
          <ImageCarousel images={screenshots} title={title} />
        ) : (
          <>
            {/* Cover image */}
            {coverImage && (
              <img
                src={coverImage}
                alt={title}
                className="absolute flex items-center justify-center object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
              />
            )}

            {/* Decorative grid dot pattern */}
            <div
              className="absolute inset-0 opacity-[0.035] dark:opacity-[0.055]"
              style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, #3b82f6 1px, transparent 0)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* Gradient orbs */}
            {!coverImage && (
              <>
                <div className="absolute -top-16 -right-16 w-52 h-52 rounded-full bg-gradient-to-br from-blue-400/25 to-indigo-400/10 dark:from-blue-400/15 dark:to-indigo-400/5 blur-3xl group-hover:scale-125 transition-transform duration-700" />
                <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-gradient-to-tr from-indigo-400/20 to-purple-400/10 dark:from-indigo-400/10 dark:to-purple-400/5 blur-3xl group-hover:scale-125 transition-transform duration-700" />
              </>
            )}

            {/* Dark overlay on cover for readability */}
            {coverImage && <div className="absolute inset-0 bg-gradient-to-r from-black/15 to-transparent" />}
          </>
        )}

        {screenshots && screenshots.length > 0 && (
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
        )}

        {/* Project number badge */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-gray-900/70 backdrop-blur-md shadow-sm text-xs font-bold text-gray-500 dark:text-gray-400">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          {isEducational ? "Academic" : `Project ${String(index + 1).padStart(2, "0")}`}
        </div>

        {/* Educational badge centered when screenshots exist, bottom-left otherwise */}
        {isEducational && screenshots && screenshots.length > 0 ? (
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
            <span className="px-4 py-2 rounded-full text-sm font-bold bg-indigo-600/85 text-white shadow-lg backdrop-blur-sm ring-1 ring-white/20">
              🎓 Educational Project
            </span>
          </div>
        ) : isEducational ? (
          <div className="relative z-10 flex flex-col items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-600/90 text-white shadow">
              🎓 Educational
            </span>
          </div>
        ) : null}
      </div>

      {/* ── RIGHT / BOTTOM content panel ── */}
      <div className="flex-1 p-7 sm:p-8 lg:p-10 flex flex-col gap-4 min-h-0 justify-between">

        {/* Header */}
        <div>
          {/* If educational, show institution + year */}
          {isEducational && (institution || year) && (
            <div className="flex items-center gap-2 mb-2">
              {institution && (
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-0.5 rounded-full">
                  {institution}
                </span>
              )}
              {year && (
                <span className="text-xs font-medium text-gray-400 dark:text-gray-500">
                  {year}
                </span>
              )}
            </div>
          )}

          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            {title}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-4">
            {description}
          </p>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2">
          {techs.map((tech, idx) => (
            <span
              key={idx}
              title={tech.name}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 text-blue-700 dark:text-blue-300 ring-1 ring-blue-200/60 dark:ring-blue-500/25 hover:ring-blue-400 dark:hover:ring-blue-400/50 transition-all duration-300"
            >
              <img src={tech.img} alt={tech.name} className="w-3.5 h-3.5 object-contain" />
              {tech.name}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-auto pt-1">
          {isEducational ? (
            /* Educational project — no links, just an informational badge */
            <div className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-semibold ring-1 ring-indigo-200/60 dark:ring-indigo-500/20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              Academic / Educational Project
            </div>
          ) : (
            <>
              {hasCode ? (
                <a
                  href={codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 ring-1 ring-gray-200/70 dark:ring-gray-700/50 hover:ring-gray-300 dark:hover:ring-gray-600 transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  View Code
                </a>
              ) : (
                <span className="flex-1 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-300 dark:text-gray-600 cursor-not-allowed ring-1 ring-gray-100 dark:ring-gray-700/30">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  Private
                </span>
              )}
              {hasLive ? (
                <a
                  href={liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Preview
                </a>
              ) : (
                <span className="flex-1 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-300 dark:text-gray-600 cursor-not-allowed ring-1 ring-gray-100 dark:ring-gray-700/30">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  Not Deployed
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
