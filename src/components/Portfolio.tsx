"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { content } from "@/data/i18n";

const navTargets = ["sobre", "experiência", "projetos", "stack", "pesquisa"];

function SectionHeading({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-7 flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl">
      <span className="pixel text-xs text-[var(--accent)]">{number}</span>
      {children}
    </h2>
  );
}

export default function Portfolio() {
  const { language, setLanguage } = useLanguage();
  const text = content[language];
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const next = saved === "light" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.dataset.theme = next;
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4" aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}>
          <a href="#inicio" className="pixel text-xs text-[var(--foreground)]">Di3goCS<span className="text-[var(--accent)]">_</span></a>
          <div className="hidden items-center gap-5 md:flex">
            {text.nav.map((item, index) => (
              <a key={item} href={`#${navTargets[index]}`} className="pixel text-[9px] text-[var(--muted)] hover:text-[var(--accent)]">{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === "pt" ? "en" : "pt")}
              className="retro-button pixel shrink-0 border border-[var(--border)] px-2 py-2 text-[9px]"
              aria-label={language === "pt" ? "Switch to English" : "Mudar para português"}
            >
              {language === "pt" ? "PT | EN" : "EN | PT"}
            </button>
            <button type="button" onClick={toggleTheme} className="retro-button shrink-0 border border-[var(--border)] p-2" aria-label={language === "pt" ? "Alternar tema" : "Toggle theme"}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="retro-button shrink-0 border border-[var(--border)] p-2 md:hidden"
              aria-label={menuOpen ? (language === "pt" ? "Fechar menu" : "Close menu") : (language === "pt" ? "Abrir menu" : "Open menu")}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <nav className="border-t border-[var(--border)] px-5 py-3 md:hidden" aria-label={language === "pt" ? "Navegação móvel" : "Mobile navigation"}>
            <div className="mx-auto flex max-w-4xl flex-col">
              {text.nav.map((item, index) => (
                <a key={item} href={`#${navTargets[index]}`} onClick={() => setMenuOpen(false)} className="pixel border-b border-[var(--border)] py-3 text-[10px] text-[var(--muted)] last:border-b-0 hover:text-[var(--accent)]">{item}</a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-4xl px-5">
        <section id="inicio" className="grid min-h-[72vh] content-center gap-5 py-20 md:grid-cols-[1fr_220px]">
          <div>
            <p className="pixel mb-5 text-[10px] text-[var(--accent)]">{text.heroRole}</p>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">Diego Silva</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">{text.heroDescription}</p>
            <div className="mt-7 flex items-center gap-2 pixel text-[10px] text-[var(--muted)]">
              <span className="terminal-cursor" aria-hidden="true" />
              {text.available}
            </div>
          </div>
          <figure className="retro-card relative aspect-square w-full max-w-[220px] justify-self-center overflow-hidden border border-zinc-200 bg-white hover:border-[#22c55e] hover:shadow-[3px_3px_0px_#22c55e] hover:-translate-x-[2px] hover:-translate-y-[2px] md:justify-self-end dark:border-zinc-800 dark:bg-[#121215]">
            <Image src="/pixel.png" alt="Avatar em pixel art de Diego Silva" fill sizes="220px" unoptimized className="pixel-art object-contain p-4" priority />
          </figure>
          <div className="flex flex-wrap gap-3 md:col-span-2">
            {[
              { label: "GitHub", href: "https://github.com/di3goCS", icon: Github },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/di3gocs", icon: Linkedin },
              { label: text.lattes, href: "https://lattes.cnpq.br/7691484795936785", icon: ArrowUpRight },
              { label: text.email, href: "mailto:diego.cs282@gmail.com", icon: Mail },
            ].map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={href.startsWith("http") ? `${label} (${language === "pt" ? "abre em nova aba" : "opens in new tab"})` : label}
                className="retro-button inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
              >
                <Icon size={15} /> {label}
              </a>
            ))}
          </div>
        </section>

        <div className="space-y-24 pb-24">
          <section id="sobre" className="scroll-mt-24">
            <SectionHeading number="01">{text.sections.about}</SectionHeading>
            <div className="grid items-start gap-5 md:grid-cols-[1.3fr_.7fr]">
              <div className="retro-card border border-[var(--border)] bg-[var(--card)] p-6">
                {text.about.paragraphs.map((paragraph, index) => (
                  <p key={paragraph} className={`leading-7 text-[var(--muted)] ${index ? "mt-4" : ""}`}>{paragraph}</p>
                ))}
                <p className="pixel mt-5 border-t border-[var(--border)] pt-4 text-[9px] text-[var(--accent)]">{text.about.footer}</p>
              </div>
              <div className="space-y-6 border-l-2 border-[var(--accent)] pl-5">
                {text.trajectory.map((group) => (
                  <section key={group.title}>
                    <h3 className="pixel mb-3 text-[9px] text-[var(--accent)]">{group.title}</h3>
                    <ul className="space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2 text-sm leading-6 text-[var(--muted)]">
                          <span className="mt-[0.65rem] h-1 w-1 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </section>

          <section id="experiência" className="scroll-mt-24">
            <SectionHeading number="02">{text.sections.experience}</SectionHeading>
            <div className="border-l border-[var(--border)]">
              {text.experiences.map((experience, index) => (
                <article key={`${experience.company}-${experience.role}`} className="relative ml-4 border-b border-[var(--border)] py-6 pl-6 last:border-b-0">
                  <span className="absolute -left-[1.32rem] top-8 h-2 w-2 bg-[var(--accent)]" />
                  <p className="pixel text-[9px] text-[var(--accent)]">{experience.period}</p>
                  <h3 className="mt-2 text-xl font-semibold">{experience.role}</h3>
                  <p className="mt-1 text-[var(--muted)]">{experience.company}</p>
                  {experience.summary && <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">{experience.summary}</p>}
                  {experience.highlights && (
                    <ul className="mt-3 space-y-1.5 text-sm leading-6 text-[var(--muted)]">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2"><span className="mt-[0.65rem] h-1 w-1 shrink-0 bg-[var(--accent)]" /><span>{highlight}</span></li>
                      ))}
                    </ul>
                  )}
                  {experience.techs.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {experience.techs.map((tech) => <span key={tech} className="pixel border border-[var(--border)] px-2 py-1 text-[8px] text-[var(--muted)]">{tech}</span>)}
                    </div>
                  )}
                  {index === 0 && <span className="pixel mt-3 inline-block text-[8px] text-[var(--accent)]">{text.present}</span>}
                </article>
              ))}
            </div>
          </section>

          <section id="projetos" className="scroll-mt-24">
            <SectionHeading number="03">{text.sections.projects}</SectionHeading>
            <div className="grid gap-4 md:grid-cols-2">
              {text.projects.map((project) => (
                <article key={project.name} className={`retro-card flex min-h-56 flex-col border border-[var(--border)] bg-[var(--card)] p-5 ${project.name === "Kd Meu Tema" ? "md:col-span-2" : ""}`}>
                  {project.badge && <span className="pixel mb-4 self-start border border-[var(--border)] px-2 py-1 text-[8px] text-[var(--muted)]">{project.badge}</span>}
                  <h3 className="text-xl font-semibold">{project.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[var(--muted)]">{project.description}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="pixel text-[8px] text-[var(--muted)]">{project.technologies.join(" / ")}</p>
                    {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={language === "pt" ? `Abrir ${project.name} em nova aba` : `Open ${project.name} in new tab`} className="text-[var(--accent)]"><ArrowUpRight size={18} /></a>}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="stack" className="scroll-mt-24">
            <SectionHeading number="04">{text.sections.stack}</SectionHeading>
            <div className="grid gap-4 md:grid-cols-3">
              {text.stacks.map((stack) => (
                <article key={stack.title} className="border border-[var(--border)] bg-[var(--card)] p-5">
                  <h3 className="pixel text-[10px] text-[var(--accent)]">{stack.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">{stack.items.map((item) => <span key={item} className="border border-[var(--border)] px-2 py-1 text-sm">{item}</span>)}</div>
                </article>
              ))}
            </div>
            <article className="mt-4 flex items-center justify-between gap-4 border border-[var(--border)] bg-[var(--card)] p-5">
              <div><p className="pixel text-[8px] text-[var(--accent)]">{text.certificationLabel}</p><h3 className="mt-2 font-semibold">{text.certification}</h3></div>
              <span className="pixel shrink-0 text-[8px] text-[var(--muted)]">GCP</span>
            </article>
          </section>

          <section id="pesquisa" className="scroll-mt-24">
            <SectionHeading number="05">{text.sections.research}</SectionHeading>
            <div className="grid gap-12 md:grid-cols-[1fr_.7fr]">
              <div>
                {text.publications.map((publication) => (
                  <article key={publication.title} className="border-t border-[var(--border)] py-5 first:border-t-0">
                    <p className="pixel text-[8px] text-[var(--accent)]">{publication.year} · {publication.venue}</p>
                    {publication.url ? <a href={publication.url} target="_blank" rel="noreferrer" className="mt-2 block font-medium leading-6 hover:text-[var(--accent)]">{publication.title}</a> : <p className="mt-2 font-medium leading-6">{publication.title}</p>}
                  </article>
                ))}
              </div>
              <div>
                <p className="pixel mb-4 text-[10px] text-[var(--accent)]">{text.awardsTitle}</p>
                {text.awards.map((award) => <p key={award} className="mb-4 border-l border-[var(--accent)] pl-4 text-sm leading-6 text-[var(--muted)]">{award}</p>)}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 px-5 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{text.footer}</p>
          <a href="https://github.com/di3goCS/di3gocs.github.io" target="_blank" rel="noopener noreferrer" aria-label={`${text.source} (${language === "pt" ? "abre em nova aba" : "opens in new tab"})`} className="inline-flex items-center gap-2 hover:text-[var(--accent)]">{text.source} <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </div>
  );
}
