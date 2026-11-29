import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { Icon, specimenIcons, Wordmark } from "@/components/vertex/icon";
import {
  Badge, Breadcrumbs, Button, CourseCard, ProgressBar, ResourceCard, ResultCard, Status,
} from "@/components/vertex/primitives";
import { FieldSpecimens, PaginationSpecimen } from "@/components/vertex/specimens";
import "../design-system.css";

export const metadata: Metadata = {
  title: "Vertex Design System",
  description: "A unified design language for the Vertex learning platform.",
};

const primary = [
  ["primary-500", "#F97316"], ["primary-400", "#FB923C"], ["primary-300", "#FDBA74"],
  ["primary-200", "#FED7AA"], ["primary-100", "#FFEEE5"],
] as const;

const neutral = [
  ["neutral-900", "#0F172A"], ["neutral-700", "#334155"], ["neutral-500", "#64748B"],
  ["neutral-300", "#CBD5E1"], ["neutral-200", "#E2E8F0"], ["neutral-100", "#F1F5F9"],
  ["neutral-50", "#FAFAFC"], ["white", "#FFFFFF"],
] as const;

const typeScale = [
  ["Display 1", "Playfair Display", "48 / 56", "Bold", "Page titles", "font-display text-display-1"],
  ["Display 2", "Playfair Display", "36 / 44", "Bold", "Section titles", "font-display text-display-2"],
  ["Heading 1", "Inter", "28 / 36", "Semi Bold", "Card titles", "text-heading-1"],
  ["Heading 2", "Inter", "22 / 30", "Semi Bold", "Sub section", "text-heading-2"],
  ["Heading 3", "Inter", "18 / 26", "Medium", "Small titles", "text-heading-3"],
  ["Body Large", "Inter", "16 / 24", "Regular", "Body copy", "text-body-large"],
  ["Body", "Inter", "14 / 20", "Regular", "Supporting text", "text-body"],
  ["Small", "Inter", "12 / 16", "Regular", "Captions, meta", "text-small"],
] as const;

const spacing = [4, 8, 12, 16, 24, 32, 40, 48, 64];

const radii = [["4px", "xs"], ["8px", "sm"], ["12px", "md"], ["16px", "lg"], ["24px", "xl"], ["Full", "full"]];

const shadows = [
  ["sm", "0 1px 2px 0", "0.05"],
  ["md", "0 4px 12px −2px", "0.08"],
  ["lg", "0 12px 24px −4px", "0.10"],
  ["xl", "0 20px 40px −8px", "0.12"],
];

const buttonVariants = [
  { variant: "primary", title: "Get Started" },
  { variant: "secondary", title: "Explore Courses" },
  { variant: "tertiary", title: "View Lesson", icon: "external" },
  { variant: "text", title: "Watch Video", icon: "play" },
] as const;

const principles = [
  { icon: "eye", title: "Clarity First", description: "Every element should communicate clearly." },
  { icon: "grid", title: "Consistency", description: "Use components and patterns consistently across the platform." },
  { icon: "target", title: "Focus & Calm", description: "Remove noise and help learners focus on what matters." },
  { icon: "accessible", title: "Accessible", description: "Design with accessibility and inclusivity in mind." },
] as const;

function SectionHeading({ number, title }: { number: string; title: string }) {
  return <h2 className="vertex-sheet-section-heading"><span aria-hidden="true">{number}</span>{title}</h2>;
}

function Panel({ number, title, className, id, children }: {
  number: string; title: string; className?: string; id?: string; children: ReactNode;
}) {
  return (
    <section id={id} className={`vertex-sheet-panel ${className ?? ""}`}>
      <SectionHeading number={number} title={title} />
      {children}
    </section>
  );
}

function Swatches({ colors }: { colors: ReadonlyArray<readonly [string, string]> }) {
  return (
    <ul className="vertex-sheet-swatches" style={{ "--swatch-count": colors.length } as CSSProperties}>
      {colors.map(([name, code]) => (
        <li key={name}>
          <div className="vertex-sheet-swatch" style={{ backgroundColor: `var(--color-${name})` }} />
          <span>{name.replace("-", " ")}</span>
          <span>{code}</span>
        </li>
      ))}
    </ul>
  );
}

export default function DesignSystem() {
  return (
    <main className="vertex-sheet">
      <div className="vertex-sheet-row vertex-sheet-hero">
        <header className="vertex-sheet-intro" id="top">
          <Wordmark />
          <h1>Design System</h1>
          <p>A unified design language for Vertex learning platform. Clean, modern and focused on clarity, consistency and intuitive learning experiences.</p>
          <small>Version 1.0 <span aria-hidden="true">·</span> May 2025</small>
        </header>
        <Panel number="01" title="Colors" className="vertex-sheet-colors">
          <h3>Primary</h3>
          <div className="vertex-sheet-primary-swatches"><Swatches colors={primary} /></div>
          <h3>Neutral</h3>
          <Swatches colors={neutral} />
        </Panel>
      </div>

      <div className="vertex-sheet-row vertex-sheet-type-row">
        <Panel number="02" title="Typography" className="vertex-sheet-typography">
          <div className="vertex-sheet-type-sample">
            <span className="font-display" aria-hidden="true">Ag</span>
            <div><h3 className="font-display">Playfair Display</h3><p>Elegant <i>•</i> Readable <i>•</i> Timeless</p></div>
          </div>
          <div className="vertex-sheet-type-sample">
            <span aria-hidden="true">Ag</span>
            <div><h3>Inter</h3><p>Clean <i>•</i> Modern <i>•</i> Highly legible</p></div>
          </div>
        </Panel>
        <Panel number="03" title="Type Scale" className="vertex-sheet-type-scale">
          <table>
            <thead><tr>{["Style", "Font", "Size / Line Height", "Weight", "Use"].map((label) =>
              <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>
              {typeScale.map(([name, font, size, weight, use, className]) => (
                <tr key={name}>
                  <th scope="row" className={className}>{name}</th>
                  <td>{font}</td><td>{size}</td><td>{weight}</td><td>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>

      <div className="vertex-sheet-row vertex-sheet-foundations">
        <Panel number="04" title="Spacing System" className="vertex-sheet-spacing">
          <h3>Base unit: 4px</h3>
          <ul>
            {spacing.map((size) => (
              <li key={size}>
                <div><span style={{ "--units": size / 4 } as CSSProperties} /></div>
                <strong>{size}</strong><span>({size / 16}rem)</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel number="05" title="Radius & Shadows" className="vertex-sheet-effects">
          <h3>Radius</h3>
          <ul className="vertex-sheet-radii">
            {radii.map(([size, radius]) => (
              <li key={radius}>
                <div style={{ "--specimen-radius": `var(--radius-${radius})` } as CSSProperties} />
                <strong>{size}</strong><span>({radius === "full" ? "circle" : radius})</span>
              </li>
            ))}
          </ul>
          <h3>Shadows</h3>
          <ul className="vertex-sheet-shadows">
            {shadows.map(([name, value, alpha]) => (
              <li key={name} style={{ boxShadow: `var(--shadow-${name})` }}>
                <strong>{name}</strong><span>{value}</span><span>rgba(15, 23, 42, {alpha})</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="vertex-sheet-row vertex-sheet-controls">
        <Panel number="06" title="Icons" className="vertex-sheet-icons">
          {(["Outline", "Filled"] as const).map((variant) => (
            <div key={variant}>
              <h3>{variant} Style</h3>
              <ul>{specimenIcons.map((name) => (
                <li key={name} aria-label={name}><Icon name={name} filled={variant === "Filled"} /></li>
              ))}</ul>
            </div>
          ))}
          <h3>Icon Specs</h3>
          <ul className="vertex-sheet-spec-list">
            <li>24×24px grid</li><li>2px stroke width (outline)</li>
            <li>Rounded line caps</li><li>Consistent optical balance</li>
          </ul>
        </Panel>
        <Panel number="07" title="Buttons" className="vertex-sheet-buttons">
          <table>
            <thead><tr><td />{buttonVariants.map(({ variant }) => <th key={variant} scope="col">{variant}</th>)}</tr></thead>
            <tbody>
              {["Default", "Hover", "Disabled"].map((state) => (
                <tr key={state}>
                  <th scope="row">{state}</th>
                  {buttonVariants.map((button) => (
                    <td key={button.variant}>
                      <Button variant={button.variant} disabled={state === "Disabled"}
                        data-preview-hover={state === "Hover" ? "" : undefined}
                        tabIndex={state === "Hover" ? -1 : undefined}>
                        {button.title}
                        {"icon" in button && <Icon name={button.icon} />}
                      </Button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Button Specs</h3>
          <ul className="vertex-sheet-spec-list">
            <li>Height: 44px (default)</li><li>Padding: 0 16px (lg), 0 12px (md)</li>
            <li>Radius: 12px</li><li>Font: Inter Medium (14–16px)</li>
          </ul>
        </Panel>
        <Panel number="08" title="Inputs" className="vertex-sheet-inputs">
          <FieldSpecimens />
          <h3>Field Specs</h3>
          <ul className="vertex-sheet-spec-list">
            <li>Height: 44px</li><li>Radius: 12px</li><li>Border: 1px solid #E2E8F0</li>
            <li>Padding: 0 16px</li><li>Focus: Border color #FB923C</li>
          </ul>
        </Panel>
      </div>

      <div className="vertex-sheet-row vertex-sheet-feedback">
        <Panel number="09" title="Badges / Tags" className="vertex-sheet-badges">
          <ul>{(["video", "lesson", "popular"] as const).map((kind) =>
            <li key={kind}><h3>{kind}</h3><Badge kind={kind} /></li>)}</ul>
        </Panel>
        <Panel number="10" title="Status / Indicators" className="vertex-sheet-statuses">
          <ul>{(["progress", "completed", "playing", "locked"] as const).map((kind) =>
            <li key={kind}><Status kind={kind} /></li>)}</ul>
        </Panel>
        <Panel number="11" title="Progress Bar" className="vertex-sheet-progress" id="progress-example">
          <ProgressBar value={35} label="Lesson completion" />
        </Panel>
      </div>

      <Panel number="12" title="Cards" className="vertex-sheet-cards" id="cards">
        <div className="vertex-sheet-card-grid">
          <div id="course-example">
            <p>Course Card</p>
            <CourseCard title="Next.js for Production" description="Build scalable, high-performance web applications with Next.js."
              mark={<span className="vertex-sheet-course-mark" aria-hidden="true">N</span>} level="Intermediate" duration="18h 24m" modules={12} />
          </div>
          <div id="video-example">
            <p>Lesson Card (Video)</p>
            <ResultCard kind="video" title="Data Fetching in Server Components"
              description="Learn how to fetch data on the server using async/await and Next.js best practices."
              details="Lesson 5.1　·　12:45" href="#video-example" action="Watch from 12:45" />
          </div>
          <div id="lesson-example">
            <p>Lesson Card (Lesson)</p>
            <ResultCard kind="lesson" title="Data Fetching & Caching"
              description="Explore different data fetching methods in Next.js and how to cache and revalidate data for optimal performance."
              details="Module 5" href="#lesson-example" action="View lesson" />
          </div>
          <div id="resource-example">
            <p>Resource Card</p>
            <ResourceCard title="Caching and Revalidation Guide" description="Deep dive into Next.js caching strategies."
              format="PDF" size="1.2 MB" href="#resource-example" />
          </div>
        </div>
      </Panel>

      <div className="vertex-sheet-footer">
        <Panel number="13" title="Navigation" className="vertex-sheet-navigation">
          <nav aria-label="Vertex navigation example" className="vertex-sheet-brand-nav">
            <a href="#top"><Wordmark /></a>
            <a href="#cards" aria-current="page">Courses</a>
            <a href="#progress-example">My Learning</a>
          </nav>
          <div className="vertex-sheet-crumb-example">
            <h3>Breadcrumbs</h3>
            <Breadcrumbs items={[
              { label: "All Courses", href: "#cards" },
              { label: "Next.js for Production", href: "#course-example" },
              { label: "Data Fetching & Caching" },
            ]} />
          </div>
          <div className="vertex-sheet-page-example">
            <h3>Pagination</h3>
            <PaginationSpecimen />
          </div>
        </Panel>
        <Panel number="14" title="Principles" className="vertex-sheet-principles">
          <ul>{principles.map(({ icon, title, description }) => (
            <li key={icon}><Icon name={icon} /><div><h3>{title}</h3><p>{description}</p></div></li>
          ))}</ul>
        </Panel>
      </div>
    </main>
  );
}
