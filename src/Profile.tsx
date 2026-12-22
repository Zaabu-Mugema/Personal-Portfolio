import { github, linkedin, newTab, resume } from "./profileLinks";
import { BackToRoadmap } from "./Roadmap";
import { useLayoutEffect, useRef } from "react";
import { ArrowDownRight, FileText, Fingerprint, Shield, ScanFace } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import portrait from "../owner.jpg";
import "./profile.css";

export function restartPortraitScan() {
  // A second visit while the portrait is still visible has no intersection change.
  const beam = document.querySelector("#about .scan-beam");
  for (const animation of beam?.getAnimations() ?? []) {
    animation.currentTime = 0;
  }
}

export default function Profile() {
  const profile = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const root = profile.current!;
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.classList.contains("badge")) {
            entry.target.classList.toggle("revealed", entry.isIntersecting);
            continue;
          }
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    root.classList.add("armed");
    root
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={profile}
      id="about"
      className="wrap block profile"
      aria-labelledby="profile-name"
    >
      <div className="profile-heading">
        <small>01 / About me</small>
        <BackToRoadmap from="about" />
        <span>
          <Shield size={15} /> Cybersecurity profile
        </span>
      </div>
      <div className="profile-layout">
        <div className="profile-portrait">
          <figure className="badge" data-reveal="">
            <div className="portrait-frame">
              <img
                src={portrait}
                width="563"
                height="938"
                alt="Zaabu Kyabayinze"
              />
              <div className="scan-beam" />
              <div className="viewfinder" />
            </div>
            <figcaption>
              <ScanFace size={20} /> ZK-01{" "}
              <span className="barcode" aria-hidden="true" />
              <Fingerprint size={24} />
            </figcaption>
          </figure>
          <div className="profile-links">
            <a href={github} {...newTab}>
              <SiGithub size={18} aria-hidden="true" /> GitHub
            </a>
            <a href={linkedin} {...newTab}>
              <FaLinkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
            <a href={resume} {...newTab}>
              <FileText size={18} aria-hidden="true" /> Résumé
            </a>
          </div>
        </div>
        <div className="profile-info">
          <div data-reveal="">
            <h2 id="profile-name">
              Zaabu <em>Kyabayinze</em>
              <b>.</b>
            </h2>
            <dl>
              <div>
                <dt>Education</dt>
                <dd>Computer Science · Rowan University</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Software development &amp; cybersecurity</dd>
              </div>
            </dl>
          </div>
          <p data-reveal="">
            I'm Zaabu Kyabayinze, a Computer Science student at Rowan University
            with a passion for software engineering, cybersecurity, and emerging
            technologies.
          </p>
          <p data-reveal="">
            I enjoy turning ideas into functional, engaging digital experiences
            and exploring how technology can solve real-world problems. My
            experience spans front-end and full-stack development, artificial
            intelligence integration, API development, and cybersecurity.
          </p>
          <p data-reveal="">
            Through projects like Sentinel, an AI-powered SOC Analyst Dashboard,
            I've explored the intersection of software development and
            cybersecurity by building applications that combine security
            monitoring, intelligent analysis, and practical problem-solving.
          </p>
          <p data-reveal="">
            I'm continuously expanding my technical skills, experimenting with
            new technologies, and challenging myself to build solutions that are
            not only innovative but meaningful.
          </p>
          <p data-reveal="">
            I believe great technology comes from curiosity, creativity, and the
            willingness to keep learning. My goal is to grow into a well-rounded
            software engineer and cybersecurity professional, contributing to
            technology that makes a difference.
          </p>
          <a href="#projects" data-reveal="">
            Explore my projects <ArrowDownRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
