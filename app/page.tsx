import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Icon, Wordmark } from "@/components/vertex/icon";
import { CourseCard } from "@/components/vertex/primitives";
import { HomeSearch } from "./home-search";
import "./home.css";

const courses = [
  {
    title: "Next.js for Production",
    description: "Build scalable, high-performance web applications with Next.js.",
    mark: "nextjs",
    markWidth: 74,
    level: "Intermediate",
    duration: "18h 24m",
    modules: 12,
  },
  {
    title: "Docker Essentials",
    description: "Containerize applications and streamline your development workflow.",
    mark: "docker",
    markWidth: 78,
    level: "Beginner",
    duration: "10h 12m",
    modules: 8,
  },
  {
    title: "TypeScript Deep Dive",
    description: "Go beyond the basics and write safer, more expressive code.",
    mark: "typescript",
    markWidth: 74,
    level: "Intermediate",
    duration: "14h 36m",
    modules: 10,
  },
];

export default function Home() {
  return (
    <div className="vertex-home">
      <div className="vertex-home-frame">
        <header className="vertex-home-header">
          <Link className="vertex-home-brand" href="/" aria-label="Vertex home"><Wordmark /></Link>
          <nav className="vertex-home-nav" aria-label="Main navigation">
            <a href="#courses">Courses</a>
            <span aria-disabled="true">My Learning</span>
          </nav>
          <div className="vertex-home-account">
            <span aria-hidden="true" className="vertex-home-notifications"><Icon name="bell" /></span>
            <Suspense>
              <Show when="signed-out">
                <SignInButton>
                  <button type="button" className="vertex-home-auth-button">Sign in</button>
                </SignInButton>
                <SignUpButton>
                  <button type="button" className="vertex-home-auth-button vertex-home-auth-primary">Sign up</button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <UserButton appearance={{ elements: { userButtonAvatarBox: "vertex-home-user-avatar" } }} />
              </Show>
            </Suspense>
          </div>
        </header>

        <main>
          <section className="vertex-home-hero" aria-labelledby="home-title">
            <p className="vertex-home-eyebrow">Intelligent Learning</p>
            <h1 id="home-title">Search your learning <span>in plain English.</span></h1>
            <p className="vertex-home-intro">Vertex understands what you want to learn and finds the exact lessons across all your courses.</p>
            <a href="#courses" className="vertex-home-cta">Explore Courses <Icon name="arrow" /></a>
            <HomeSearch />
          </section>

          <section className="vertex-home-courses" id="courses" aria-labelledby="courses-title">
            <div className="vertex-home-courses-heading">
              <h2 id="courses-title">All Courses</h2>
              <a href="#course-list">View all courses <Icon name="arrow" /></a>
            </div>
            <ul className="vertex-home-course-grid" id="course-list">
              {courses.map(({ mark, markWidth, ...course }) => (
                <li key={mark}>
                  <CourseCard {...course} moduleIcon="file" mark={
                    <Image src={`/vertex-home/${mark}.png`} alt="" width={markWidth} height={74} unoptimized />
                  } />
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="vertex-home-footer">
          <p><Icon name="star" /> New courses and lessons added every week.</p>
          <div className="vertex-home-bars" aria-hidden="true">
            {Array.from({ length: 15 }, (_, index) => <span key={index} />)}
          </div>
        </footer>
      </div>
    </div>
  );
}
