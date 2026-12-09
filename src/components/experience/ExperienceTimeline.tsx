import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { formatDuration, formatYearMonth, monthsBetween } from "@/lib/dateRange";
import StrokeText from "../common/StrokeText";

export type ExperienceRole = {
  title: string;
  // Year-month, e.g. "2026-03". Leave `end` out for a current role.
  start: string;
  end?: string;
  highlights: string[];
  tags: string[];
};

export type ExperienceEntry = {
  company: string;
  // Leave out when the company has no public site; the name then renders as plain text.
  companyLink?: string;
  logo: StaticImport;
  employment: string;
  // Newest role first.
  roles: ExperienceRole[];
};

// Dates use the visitor's clock for "Present", which can differ from build time.
const RoleDates = ({ start, end }: Pick<ExperienceRole, "start" | "end">) => (
  <p className="shrink-0 text-sm text-sky-700 tabular-nums" suppressHydrationWarning>
    {formatYearMonth(start)} – {end ? formatYearMonth(end) : "Present"}
    <span className="ml-2 text-slate-500">{formatDuration(monthsBetween(start, end))}</span>
  </p>
);

// StrokeText takes a pixel font size, so pick it from the breakpoint instead of a Tailwind class.
const useIsMdUp = () => {
  const [isMdUp, setIsMdUp] = useState<boolean>(true);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setIsMdUp(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return isMdUp;
};

const ExperienceEntryItem = ({
  entry: { company, companyLink, logo, employment, roles },
  titleSize,
}: {
  entry: ExperienceEntry;
  titleSize: number;
}) => {
  const hasSeveralRoles = roles.length > 1;
  const companyStart = roles[roles.length - 1].start;
  const companyEnd = roles.some((r) => !r.end) ? undefined : roles.map((r) => r.end as string).sort().at(-1);

  // Outline draws in when the entry scrolls into view; the fill follows the text colour.
  const title = (
    <StrokeText
      text={company}
      fit
      trigger="scroll"
      strokeColor="#0284c7"
      fillColor="currentColor"
      strokeWidth={0.8}
      drawDuration={1.4}
      fillDelay={0.1}
      stagger={0.04}
      fontSize={titleSize}
      fontWeight={500}
      letterSpacing={-0.3}
    />
  );

  return (
    <li className="relative pl-12 md:pl-20">
      <div className="absolute left-0 top-0 size-10 md:size-12 overflow-hidden rounded-xl bg-white ring-4 ring-app-white-ai shadow-sm">
        <Image src={logo} alt={`${company} logo`} width={96} height={96} className="size-full object-cover" />
      </div>

      <header className="min-h-10 md:min-h-12 flex flex-col justify-center">
        {companyLink ? (
          <Link
            href={companyLink}
            target="_blank"
            className="group inline-flex w-fit items-center gap-1 text-sky-900 hover:text-sky-600 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            {title}
            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <span className="w-fit text-sky-900">{title}</span>
        )}
        <p className="text-sm text-slate-500" suppressHydrationWarning>
          {employment}
          {hasSeveralRoles ? `, ${formatDuration(monthsBetween(companyStart, companyEnd))}` : null}
        </p>
      </header>

      <div className="mt-4 rounded-xl border border-sky-100 bg-white/60 backdrop-blur-sm divide-y divide-sky-100">
        {roles.map((role) => (
          <article key={role.title} className="relative p-4 md:p-6">
            {hasSeveralRoles ? (
              // Sits on the timeline rail, marking where each role starts.
              <span
                aria-hidden
                className="absolute top-6 md:top-8 -left-[33px] md:-left-[61px] size-2.5 rounded-full bg-app-white-ai ring-2 ring-sky-500"
              />
            ) : null}
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-4">
              <h3 className="text-xl font-medium text-slate-900">{role.title}</h3>
              <RoleDates start={role.start} end={role.end} />
            </div>
            <ul className="mt-3 space-y-1.5 pl-5 list-disc marker:text-sky-400 text-slate-700 leading-relaxed max-w-[70ch]">
              {role.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {role.tags.length ? (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {role.tags.map((tag) => (
                  <li
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full border border-sky-100 bg-sky-50 text-xs text-sky-800"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </li>
  );
};

const ExperienceTimeline = ({ entries }: { entries: ExperienceEntry[] }) => {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const titleSize = useIsMdUp() ? 34 : 30;
  // The rail fills in as the reader scrolls through their career.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });

  return (
    <ol ref={listRef} className="relative mt-12 space-y-12">
      <span
        aria-hidden
        className="absolute left-5 md:left-6 top-6 bottom-6 w-[2px] -translate-x-1/2 rounded-full bg-sky-200"
      />
      <motion.span
        aria-hidden
        style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
        className="absolute left-5 md:left-6 top-6 bottom-6 w-[2px] -translate-x-1/2 origin-top rounded-full bg-sky-600"
      />
      {entries.map((entry) => (
        <ExperienceEntryItem key={entry.company} entry={entry} titleSize={titleSize} />
      ))}
    </ol>
  );
};

export default ExperienceTimeline;
