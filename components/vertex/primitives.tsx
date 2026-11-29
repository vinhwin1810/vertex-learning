import type { ComponentPropsWithRef, ComponentPropsWithoutRef, ReactNode } from "react";
import { Icon } from "./icon";
import "./vertex.css";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
type ButtonProps = ComponentPropsWithoutRef<"button"> & { variant?: ButtonVariant };

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button {...props} type={type} data-variant={variant} className={`vertex-button ${className ?? ""}`} />;
}

export function SearchField({ id, className, ...props }: ComponentPropsWithRef<"input">) {
  return (
    <div className={`vertex-field vertex-search ${className ?? ""}`}>
      <Icon name="search" />
      <input {...props} id={id} type="search" />
      <kbd aria-hidden="true">⌘ K</kbd>
    </div>
  );
}

export function SelectField({ children, className, ...props }: ComponentPropsWithoutRef<"select">) {
  return (
    <div className={`vertex-field vertex-select ${className ?? ""}`}>
      <select {...props}>{children}</select>
      <Icon name="down" />
    </div>
  );
}

const badges = { video: "Video", lesson: "Lesson", popular: "Popular" } as const;

export function Badge({ kind }: { kind: keyof typeof badges }) {
  return <span className="vertex-badge" data-kind={kind}>{badges[kind]}</span>;
}

const statuses = {
  progress: { label: "In Progress", icon: "progress" },
  completed: { label: "Completed", icon: "check" },
  playing: { label: "Now Playing", icon: "play" },
  locked: { label: "Locked", icon: "lock" },
} as const;

export function Status({ kind }: { kind: keyof typeof statuses }) {
  const { label, icon } = statuses[kind];
  return <span className="vertex-status" data-kind={kind}><Icon name={icon} filled={kind === "playing"} />{label}</span>;
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="vertex-progress">
      <progress aria-label={label} max={100} value={value} />
      <span aria-hidden="true"><strong>{value}%</strong> complete</span>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumbs">
      <ol className="vertex-breadcrumbs">
        {items.map(({ label, href }, index) => {
          const current = index === items.length - 1;
          return (
            <li key={label}>
              {index > 0 && <Icon name="right" />}
              {current ? <span aria-current="page">{label}</span> : <a href={href}>{label}</a>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

type CardProps = { title: string; description: string };
type ResultCardProps = CardProps & { kind: "video" | "lesson"; details: ReactNode; href: string; action: string };

export function CourseCard({ title, description, mark, level, duration, modules, moduleIcon = "folder" }: CardProps & {
  mark: ReactNode; level: string; duration: string; modules: number; moduleIcon?: "file" | "folder";
}) {
  return (
    <article className="vertex-card">
      <div className="vertex-card-header">
        {mark}
        <div><h3>{title}</h3><p>{description}</p></div>
      </div>
      <p className="vertex-card-meta">
        <span><Icon name="bars" filled />{level}</span>
        <span><Icon name="clock" />{duration}</span>
        <span><Icon name={moduleIcon} />{modules} modules</span>
      </p>
    </article>
  );
}

export function ResultCard({ title, description, kind, details, href, action }: ResultCardProps) {
  return (
    <article className="vertex-card">
      <Badge kind={kind} />
      <h3>{title}</h3>
      <p>{description}</p>
      <footer className="vertex-card-meta">
        <span>{details}</span>
        <a href={href}>
          {kind === "video" && <Icon name="play" />}
          {action}
          {kind === "lesson" && <Icon name="external" />}
        </a>
      </footer>
    </article>
  );
}

export function ResourceCard({ title, description, format, size, href }: CardProps & { format: string; size: string; href: string }) {
  return (
    <article className="vertex-card">
      <div className="vertex-card-header">
        <Icon name="file" />
        <div><h3>{title}</h3><p>{description}</p></div>
      </div>
      <footer className="vertex-card-meta">
        <span>{format} <span aria-hidden="true">·</span> {size}</span>
        <a href={href} aria-label={`Open ${title}`}><Icon name="external" /></a>
      </footer>
    </article>
  );
}
