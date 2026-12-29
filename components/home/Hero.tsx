import Link from "next/link";
import { ArrowRight } from "lucide-react";

const domains = [
  "arts",
  "sciences",
  "humanities",
  "business",
  "public service",
];

/**
 * Arts on paper, sciences on a measured grid. The two halves sit side by side;
 * no text crosses the seam. The Academy's full name and acronym lead.
 */
export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative z-10 overflow-x-clip bg-paper"
    >
      <div className="absolute inset-0 paper-grain" aria-hidden />

      <div className="container mx-auto px-5 md:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-12">
          {/* arts: the name and the statement */}
          <div className="lg:col-span-8 py-12 md:py-16 lg:py-20 lg:pr-6">
            <div className="mb-12 md:mb-14 rise">
              <div className="flex items-center gap-5 md:gap-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt="Seal of the Asian American Academy of Arts and Sciences"
                  width={112}
                  height={112}
                  className="h-20 w-20 md:h-28 md:w-28 shrink-0 object-contain drop-shadow-[0_10px_18px_rgba(27,43,75,0.28)]"
                />
                <p className="min-w-0 text-brand-primary leading-[1.04] tracking-[-0.015em]">
                  <span className="block text-[1.55rem] sm:text-[2.4rem] md:text-[3.1rem] font-semibold">
                    Asian American
                  </span>
                  <span className="block text-[1.55rem] sm:text-[2.4rem] md:text-[3.1rem] italic">
                    Academy of Arts and Sciences
                  </span>
                </p>
              </div>
            </div>

            <h1
              id="hero-title"
              className="text-[clamp(2.9rem,6.1vw,6.2rem)] leading-[0.95] tracking-[-0.035em] font-normal text-brand-primary"
            >
              <span className="block rise" style={{ animationDelay: "80ms" }}>
                Where excellence
              </span>
              <span className="block rise" style={{ animationDelay: "160ms" }}>
                is{" "}
                <span className="relative inline-block">
                  recognized.
                  <svg
                    aria-hidden
                    viewBox="0 0 400 24"
                    preserveAspectRatio="none"
                    className="absolute left-0 -bottom-[0.06em] h-[0.16em] w-full overflow-visible"
                  >
                    <path
                      d="M3 15 C 55 3, 105 21, 165 11 S 285 5, 397 13"
                      fill="none"
                      stroke="#9A2F2B"
                      strokeWidth="5"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </span>
              </span>
              <span
                className="block italic text-seal mt-1 md:mt-3 rise"
                style={{ animationDelay: "280ms" }}
              >
                Where legacy
              </span>
              <span
                className="block italic text-seal rise"
                style={{ animationDelay: "360ms" }}
              >
                is established.
              </span>
            </h1>

            <p
              className="mt-10 max-w-xl text-lg md:text-xl text-text-muted leading-relaxed rise"
              style={{ animationDelay: "480ms" }}
            >
              AAAAS honors extraordinary Asian American achievement and mentors
              the leaders who come next, from high school classrooms to the
              halls of Congress.
            </p>
          </div>

          {/* sciences: the Academy at a glance */}
          <div className="relative lg:col-span-4 -mx-5 md:-mx-8 lg:mx-0 px-5 md:px-8 lg:px-0 pt-12 pb-28 lg:pt-20 lg:pb-60 text-paper flex flex-col justify-center">
            {/* ghost grid: continues the blueprint where the blocks step away,
                and spills a little below the hero, fading out */}
            <div
              aria-hidden
              className="hidden lg:block absolute inset-y-0 -bottom-24 -left-8 -right-[100vw] bg-paper"
              style={{
                backgroundImage: [
                  "linear-gradient(rgba(27,43,75,.13) 1px,transparent 1px)",
                  "linear-gradient(90deg,rgba(27,43,75,.13) 1px,transparent 1px)",
                ].join(","),
                backgroundSize: "96px 96px,96px 96px",
                backgroundPosition: "0 100%,0 100%",
                maskImage:
                  "linear-gradient(to bottom, #000 calc(100% - 7rem), transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 calc(100% - 7rem), transparent 100%)",
              }}
            />

            {/* the navy blocks: a grid that steps down at the bottom left */}
            <div
              aria-hidden
              className="absolute inset-y-0 -left-8 -right-[100vw] border-l-[3px] border-brass bg-brand-dark [clip-path:polygon(0_0,100%_0,100%_100%,192px_100%,192px_calc(100%-48px),96px_calc(100%-48px),96px_calc(100%-96px),0_calc(100%-96px))] lg:[clip-path:polygon(0_0,100%_0,100%_100%,384px_100%,384px_calc(100%-96px),192px_calc(100%-96px),192px_calc(100%-192px),0_calc(100%-192px))]"
              style={{
                backgroundImage: [
                  "linear-gradient(rgba(247,242,231,.075) 1px,transparent 1px)",
                  "linear-gradient(90deg,rgba(247,242,231,.075) 1px,transparent 1px)",
                  "linear-gradient(rgba(247,242,231,.035) 1px,transparent 1px)",
                  "linear-gradient(90deg,rgba(247,242,231,.035) 1px,transparent 1px)",
                ].join(","),
                backgroundSize: "96px 96px,96px 96px,24px 24px,24px 24px",
                backgroundPosition: "0 100%,0 100%,0 100%,0 100%",
                backgroundOrigin: "border-box",
              }}
            >
              {/* a few filled tiles, so the grid reads as blocks */}
              {[
                [3, 6],
                [5, 4],
                [6, 7],
                [7, 3],
                [2, 3],
              ].map(([c, r]) => (
                <span
                  key={`${c}-${r}`}
                  className="absolute bg-paper/[0.05]"
                  style={{ left: c * 96 + 1, bottom: r * 96, width: 95, height: 95 }}
                />
              ))}
              <span
                className="absolute border border-brass/50"
                style={{ left: 4 * 96 + 1, bottom: 5 * 96, width: 95, height: 95 }}
              />
            </div>
            <p className="relative label text-brass mb-5">Honored across</p>
            <ul className="relative mb-10">
              {domains.map((d) => (
                <li
                  key={d}
                  className="py-3.5 text-xl md:text-2xl italic capitalize"
                >
                  {d}
                </li>
              ))}
            </ul>
            <div className="relative flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 font-ui">
              <Link
                href="#programs"
                className="inline-flex items-center justify-center gap-2 bg-brass text-brand-dark px-6 h-12 text-[0.95rem] font-semibold hover:bg-[#c8a252] transition-colors"
              >
                See the programs <ArrowRight size={16} aria-hidden />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center border border-paper/60 text-paper px-6 h-12 text-[0.95rem] font-semibold hover:bg-paper hover:text-brand-dark transition-colors"
              >
                Member sign-in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
