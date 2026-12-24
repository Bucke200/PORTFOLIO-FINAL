import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Decode, { DecodedHeading } from "@/components/decode";
import Intro from "@/components/intro";
import Header from "@/components/header";
import ContactForm from "@/components/contact";
import Reveal from "@/components/reveal";

const github = "https://github.com/Bucke200";
const email = "srinjaypanja200@gmail.com";

const projects = [
  {
    name: "SeatSync",
    repo: "seatsync",
    image: "seatsync",
    summary:
      "A live seat map for event booking. Timed holds in PostgreSQL keep two people from buying the same seat, even if they check out together.",
    stack: "TypeScript · Next.js · PostgreSQL · Redis",
    url: "https://seatsync-teal.vercel.app/",
  },
  {
    name: "Hisaab",
    repo: "hisaab",
    image: "hisaab",
    summary:
      "Split a group bill equally, by amount or by percentage. Hisaab tracks balances down to the paisa and suggests who should pay whom.",
    stack: "React · Node.js · Express · MongoDB",
    url: "https://hisaab-mocha.vercel.app/",
  },
  {
    name: "PhishNet",
    repo: "PhishNet",
    image: "phishnet",
    summary:
      "A Microsoft Edge extension that checks links for phishing. It scores the URL first, then uses a language model to examine suspicious pages.",
    stack: "LightGBM · FastAPI · Playwright · Cloud Run",
    url: "https://microsoftedge.microsoft.com/addons/detail/phishnet-detector/imkjalcehakeblmhkkckdglfhekmkhda",
  },
  {
    name: "Swarantara",
    repo: "Swarantara",
    image: "swarantara",
    summary:
      "A translator for Indian languages. Speak or type a phrase, then listen to the translation or read it on screen.",
    stack: "Vue.js · Express · Sarvam AI",
    url: "https://swarantara-swart.vercel.app/",
  },
];

const roles = [
  [
    "Sep 2023 – Present",
    "Open-source contributor & mentor",
    "GSSoC, SSoC, SWoC & Hacktoberfest",
    "I’ve mentored over 100 contributors on Git workflows, code reviews and continuous integration, and contributed to tldr-pages and The Algorithms.",
  ],
  [
    "Jul – Aug 2025",
    "AI & Data Intern",
    "1M1B",
    "I used weather and solar generation data to forecast power output. My XGBoost model reached a mean absolute error of 2.6 MW.",
  ],
  [
    "Apr – May 2025",
    "Java Developer Intern",
    "ShadowFox",
    "I built Spring Boot services for opening accounts and transferring funds, then added automated JUnit tests to the deployment workflow.",
  ],
  [
    "2025 · Cohort 1",
    "Arcade Facilitator",
    "Google Cloud",
    "I helped more than 50 developers work through hands-on cloud labs and earn Google Cloud skill badges.",
  ],
];

function Research() {
  return (
    <section id="research" className="split study" data-reveal="">
      <div>
        <DecodedHeading as="h2">Research</DecodedHeading>
        <p className="meta">Research lead · Mar 2026 – Present</p>
      </div>
      <div>
        <DecodedHeading as="h3">What does DP-SGD keep private?</DecodedHeading>
        <p>
          Can someone tell whether a particular image was used to train a model? I lead a
          four-student team studying that question with differentially private stochastic gradient
          descent (DP-SGD).
        </p>
        <p>
          We tested gradient clipping and added noise separately. On our CIFAR-10 setup, clipping
          alone brought the membership test close to chance, at a cost to accuracy. Noise still
          matters for a formal privacy guarantee.
        </p>
        <figure>
          <figcaption>
            Membership inference on CIFAR-10 <span>Attack AUC</span>
          </figcaption>
          {(
            [
              ["Standard training", 0.858],
              ["Clipping only", 0.523],
              ["DP-SGD", 0.519],
            ] as const
          ).map(([label, score]) => (
            <div key={label} className="result">
              <span>{label}</span>
              <div className="track">
                <div style={{ width: `${score * 100}%` }} />
              </div>
              <b>{score.toFixed(3)}</b>
            </div>
          ))}
          <p className="note">Chance is 0.500. Both clipped runs use a norm bound of 1.0.</p>
        </figure>
        <div className="links">
          <a className="line" href={`${github}/DP-SGD/blob/main/PAPER.md`}>
            Read manuscript <ArrowUpRight />
          </a>
          <a className="line" href={`${github}/DP-SGD`}>
            Code & data <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const mailConfigured = Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.EMAIL_FROM &&
      process.env.EMAIL_TO,
  );
  return (
    <>
      <a className="skip" href="#projects">
        Skip to work
      </a>
      <Header />
      <main className="wrap">
        <Intro github={github} />

        <section id="projects">
          <div className="heading">
            <DecodedHeading as="h2">Selected work</DecodedHeading>
            <a href={`${github}?tab=repositories`}>
              All projects <ArrowUpRight />
            </a>
          </div>
          {projects.map(({ name, repo, summary, image, stack, url }) => (
            <article key={name} className="project" data-reveal="">
              <div className="thumbnail">
                <Image src={`/${image}.webp`} alt="" width={560} height={350} unoptimized />
              </div>
              <div>
                <h3>
                  <a
                    href={url}
                    aria-label={`${name} — ${name === "PhishNet" ? "Edge Add-ons" : "live demo"}`}
                  >
                    <span>
                      <Decode>{name}</Decode>
                    </span>
                    <ArrowUpRight className="jump" />
                  </a>
                </h3>
                <p>{summary}</p>
                <div className="meta">
                  {stack}
                  <a href={`${github}/${repo}`} aria-label={`${name} source code`}>
                    Source <ArrowUpRight />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
        <Research />
        <section id="experience" className="split">
          <DecodedHeading as="h2">Experience</DecodedHeading>
          <div className="timeline">
            {roles.map(([dates, title, company, description]) => (
              <article className="job" key={title} data-reveal="">
                <div className="job-heading">
                  <DecodedHeading as="h3">{title}</DecodedHeading>
                  <span className="meta">{dates}</span>
                </div>
                <div className="company">{company}</div>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="about" data-reveal="">
          <div className="profile">
            <Image
              src="/cafe.webp"
              width={1280}
              height={960}
              alt="Srinjay Panja at a café"
              unoptimized
            />
          </div>
          <div>
            <DecodedHeading as="h2">About me</DecodedHeading>
            <p>
              I’m Srinjay, an Information Science and Engineering student at Dayananda Sagar Academy
              of Technology and Management in Bengaluru. I expect to graduate in 2027.
            </p>
            <p>
              I like the parts of software that are easy to overlook. When two people reach for the
              last seat, who gets it? How do you split a bill without losing a paisa? Those
              questions shaped SeatSync and Hisaab.
            </p>
            <p>
              Outside my projects, I review open-source contributions and solve programming
              problems.
            </p>
            <div className="links">
              <a className="line" href="https://codeforces.com/profile/CyntaxError">
                Codeforces <ArrowUpRight />
              </a>
              <a className="line" href="https://leetcode.com/u/ashborn200/">
                LeetCode <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
        <section id="contact" className="split">
          <DecodedHeading as="h2">Get in touch</DecodedHeading>
          <div>
            <a className="email" href={`mailto:${email}`}>
              {email}
              <ArrowUpRight />
            </a>
            <div className="links">
              <a className="line" href="https://www.linkedin.com/in/srinjaypanja/">
                LinkedIn <ArrowUpRight />
              </a>
              <a className="line" href={github}>
                GitHub <ArrowUpRight />
              </a>
              <a className="line" href="https://x.com/srinjay_panja">
                X <ArrowUpRight />
              </a>
            </div>
            {mailConfigured && <ContactForm />}
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Srinjay Panja</span>
        <a href="#intro">
          Back to top <ArrowUp />
        </a>
      </footer>
      <Reveal />
    </>
  );
}
