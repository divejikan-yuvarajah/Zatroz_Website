import Image from "next/image";
import { BrandMark } from "@/components/layout/home-link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import type { PublicHomePeople, PublicPerson } from "@/content/people";
import { cn } from "@/lib/cn";

export type HomeTeamProps = {
  people: PublicHomePeople;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
};

function PersonProfile({
  person,
  headingLevel = 3,
  idPrefix = "",
}: {
  person: PublicPerson;
  headingLevel?: 2 | 3;
  idPrefix?: string;
}) {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";
  const titleId = `${idPrefix}${person.id}-name`;

  return (
    <article
      aria-labelledby={titleId}
      className="ds-transition min-w-0 rounded-xl border border-border-subtle bg-surface p-6 shadow-card hover:border-brand-border-hover"
    >
      {person.portrait ? (
        <div className="mb-4 overflow-hidden rounded-lg border border-border-subtle bg-surface-muted">
          <Image
            src={person.portrait.src}
            alt={person.portrait.alt}
            width={person.portrait.width}
            height={person.portrait.height}
            sizes="(max-width: 1023px) 100vw, 20vw"
            className="h-auto w-full object-cover object-top"
            unoptimized={person.portrait.src.toLowerCase().endsWith(".svg")}
          />
        </div>
      ) : null}
      <HeadingTag id={titleId} className="ds-h3 m-0">
        {person.displayName}
      </HeadingTag>
      <p className="mt-1 m-0 font-mono text-xs font-semibold text-brand-strong uppercase">
        {person.role}
      </p>
      <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
        {person.bio}
      </p>
      {person.links.length > 0 ? (
        <ul className="mt-4 list-none space-y-1.5 border-t border-border-subtle pt-3 p-0 text-sm">
          {person.links.map((link) => (
            <li key={`${person.id}-${link.href}`}>
              <TextLink href={link.href} newTab>
                {link.label}
              </TextLink>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

/**
 * SEYVIXA UserStoriesSection-inspired bento layout for studio introduction
 * and working principles. Honest to available approved assets.
 */
export function HomeTeam({
  people,
  headingLevel = 2,
  idPrefix = "",
  className,
}: HomeTeamProps) {
  const HeadingTag = headingLevel === 1 ? "h1" : "h2";
  const headingId = `${idPrefix}${people.id}-heading`;
  const sectionId = `${idPrefix}${people.id}`;
  const showProfiles = people.people.length > 0;
  const showTeamPhoto = people.layout === "team-photo" && people.teamPhoto;

  return (
    <Section
      as="section"
      surface="muted"
      id={sectionId}
      aria-labelledby={headingId}
      className={cn(className)}
    >
      <Container>
        <div className="space-y-6">
          {/* Top Large 12-Column Studio Card (matching SEYVIXA UserStoriesSection) */}
          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-border-subtle bg-surface p-6 shadow-card sm:p-8 lg:grid-cols-12 lg:p-12">
            <div className="space-y-5 border-b border-border-subtle pb-6 lg:col-span-4 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
              <span className="t-eyebrow">Studio &amp; Principles</span>
              <HeadingTag id={headingId} className="ds-h2 m-0">
                {people.heading}
              </HeadingTag>

              <div className="flex items-center gap-3 pt-1">
                <BrandMark size="lg" />
                <div>
                  <p className="m-0 text-sm font-bold text-ink">
                    Zatroz Software Studio
                  </p>
                  <p className="m-0 text-xs text-text-muted">
                    Direct builder collaboration
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-8 lg:pl-4">
              <p className="m-0 text-lg font-medium leading-relaxed text-ink">
                {people.companyIntro}
              </p>
              <p className="m-0 text-base leading-relaxed text-text-body">
                {people.communicationNote}
              </p>

              {people.action ? (
                <div className="pt-2">
                  <ButtonLink href={people.action.href} variant="secondary">
                    {people.action.label}
                  </ButtonLink>
                </div>
              ) : null}
            </div>
          </div>

          {/* 3 Side-by-Side Working Principle Cards */}
          {people.principles.length > 0 ? (
            <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
              {people.principles.map((principle, index) => (
                <li
                  key={principle.id}
                  className="ds-transition flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-7 shadow-card hover:border-brand-border-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-9 items-center justify-center rounded-sm border border-brand-border bg-brand-tint font-mono text-xs font-bold text-brand-strong">
                        0{index + 1}
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-text-muted uppercase">
                        Principle
                      </span>
                    </div>
                    <h3 className="mt-4 m-0 text-lg font-bold tracking-tight text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 m-0 text-sm leading-relaxed text-text-body">
                      {principle.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}

          {showTeamPhoto && people.teamPhoto ? (
            <figure className="m-0 overflow-hidden rounded-xl border border-border-subtle bg-surface p-4 shadow-card">
              <div className="overflow-hidden rounded-lg border border-border-subtle">
                <Image
                  src={people.teamPhoto.src}
                  alt={people.teamPhoto.alt}
                  width={people.teamPhoto.width}
                  height={people.teamPhoto.height}
                  sizes="100vw"
                  className="h-auto w-full object-cover object-center"
                  unoptimized={people.teamPhoto.src
                    .toLowerCase()
                    .endsWith(".svg")}
                />
              </div>
              {people.teamPhoto.caption ? (
                <figcaption className="mt-3 text-xs text-text-muted">
                  {people.teamPhoto.caption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}

          {showProfiles ? (
            <div
              className={cn(
                "grid gap-6 pt-2",
                people.people.length > 1
                  ? "sm:grid-cols-2 lg:grid-cols-3"
                  : "max-w-md",
              )}
            >
              {people.people.map((person) => (
                <PersonProfile
                  key={person.id}
                  person={person}
                  headingLevel={3}
                  idPrefix={idPrefix}
                />
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
