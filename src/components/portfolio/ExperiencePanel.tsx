import * as React from "react";
import Link from "next/link";
import { awards, certifications, duration, education, experience, formatMonth, languages, publications, type YearMonth } from "@/data/experience";

/** Experience and credentials for the profile column of the home page. Highlights stay folded so the column reads fast. */

function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
      {children}
    </h2>
  );
}

export function ExperiencePanel() {
  const now = new Date();
  const today: YearMonth = { year: now.getFullYear(), month: now.getMonth() + 1 };

  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="experience" className="flex flex-col gap-4">
        <SectionTitle id="experience">Experience</SectionTitle>
        <ol className="flex flex-col gap-6 border-l border-border/60 pl-5">
          {experience.map((role) => {
            const bullets = role.groups.reduce((n, g) => n + g.bullets.length, 0);
            return (
              <li key={role.company} className="relative">
                <span aria-hidden className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                <p className="text-xs tabular-nums text-muted-foreground">
                  {formatMonth(role.start)} to {role.end ? formatMonth(role.end) : "present"} · {duration(role.start, role.end ?? today)}
                </p>
                <h3 className="mt-0.5 font-semibold leading-snug">{role.title}</h3>
                <p className="text-sm text-foreground/80">
                  {role.company} · {role.location}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{role.summary}</p>
                <details className="group mt-2 text-sm">
                  <summary className="cursor-pointer select-none font-medium text-foreground/90 hover:text-foreground focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {bullets} highlights
                  </summary>
                  <div className="mt-3 flex flex-col gap-3">
                    {role.groups.map((group) => (
                      <div key={group.title}>
                        <p className="font-medium leading-snug text-foreground/90">
                          {group.href ? (
                            <Link href={group.href} className="underline-offset-4 hover:text-primary hover:underline">
                              {group.title}
                            </Link>
                          ) : (
                            group.title
                          )}
                        </p>
                        <ul className="mt-1.5 flex flex-col gap-1.5">
                          {group.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-2 leading-relaxed text-muted-foreground">
                              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {role.stack && <p className="text-xs leading-relaxed text-muted-foreground">Stack: {role.stack.join(", ")}</p>}
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="education-heading" className="flex flex-col gap-3">
        <SectionTitle id="education-heading">Education</SectionTitle>
        {education.map((e) => (
          <div key={e.school} className="text-sm">
            <p className="font-medium">{e.degree}</p>
            <p className="text-muted-foreground">
              {e.school} · {e.period}
            </p>
          </div>
        ))}
      </section>

      <section aria-labelledby="certifications-heading" className="flex flex-col gap-3">
        <SectionTitle id="certifications-heading">Certifications</SectionTitle>
        <ul className="flex flex-col gap-2 text-sm">
          {certifications.map((c) => (
            <li key={c.name}>
              <span className="font-medium">{c.name}</span>
              <span className="text-muted-foreground"> · {c.issuer}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-heading" className="flex flex-col gap-3">
        <SectionTitle id="more-heading">Publication, awards & languages</SectionTitle>
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
          {publications.map((p) => (
            <li key={p.title}>
              <Link href={p.href} className="text-foreground/90 underline-offset-4 hover:text-primary hover:underline">
                {p.title}
              </Link>
            </li>
          ))}
          {awards.map((a) => (
            <li key={a}>{a}</li>
          ))}
          <li>{languages.join(" · ")}</li>
        </ul>
      </section>
    </div>
  );
}
