"use client";

import Decode from "./decode";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useState } from "react";

const profiles = [
  {
    heading: "Software",
    title: "Engineer",
    bio: "I build real-time web applications and study what machine learning models reveal about their training data.",
    label: "View work",
    target: "#projects",
  },
  {
    heading: "ML",
    title: "Researcher",
    bio: "I lead a four-student team studying how well differential privacy protects the images used to train models.",
    label: "Explore research",
    target: "#research",
  },
];

export default function Intro({ github }: { github: string }) {
  const [research, setResearch] = useState(false);
  const current = profiles[Number(research)];

  return (
    <section id="intro">
      <div className="intro-copy">
        <div className="location">
          <MapPin /> Bengaluru, India
        </div>
        <h1 key={current.title} aria-label={`${current.heading} ${current.title}`}>
          <span>
            <Decode>{current.heading}</Decode>
          </span>{" "}
          <em>
            <Decode>{current.title}</Decode>
          </em>
        </h1>
        <div className="intro-bio">
          {profiles.map((profile) => (
            <p key={profile.title} aria-hidden={profile !== current}>
              {profile.bio}
            </p>
          ))}
        </div>
        <div className="links">
          <a className="line" href={current.target}>
            {current.label}
            <ArrowDown />
          </a>
          <a className="line" href="/Srinjay_Panja_Resume.pdf" download>
            Résumé <ArrowUpRight />
          </a>
          <a className="line" href={github}>
            GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="hero-photo" data-research={research}>
        <div className="portrait-layers">
          <Image
            src="/about.webp"
            alt="Srinjay Panja"
            width={1280}
            height={960}
            priority
            unoptimized
            draggable={false}
          />
          <div className="ink" aria-hidden="true">
            <Image
              src="/about.webp"
              alt=""
              width={1280}
              height={960}
              unoptimized
              draggable={false}
            />
          </div>
        </div>
        <fieldset className="roles" aria-label="Choose introduction">
          {profiles.map((profile, index) => (
            <button
              type="button"
              key={profile.title}
              aria-pressed={profile === current}
              onClick={() => setResearch(index === 1)}
            >
              {profile.title}
            </button>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
