import { BackToRoadmap } from "./Roadmap";
import { useLayoutEffect, useRef } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Fingerprint,
  Shield,
  ScanFace,
} from "lucide-react";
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
            <div className="profile-links">
              <a href="https://github.com/Zaabu-Mugema">
                GitHub <ArrowUpRight size={15} />
              </a>
              <a href="https://www.linkedin.com/in/zaabu-kyabayinze-397549354/">
                LinkedIn <ArrowUpRight size={15} />
              </a>
              <a href="https://drive.google.com/file/d/1q4SPJzX0WpTxWO1SlP4lkMTArIyJ71e2/view">
                Résumé <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <p data-reveal="">
            I like building interfaces that help people make sense of data. In
            Sentinel, I grouped repeated Windows security alerts so an analyst
            can trace failed sign-ins and record what they find.
          </p>
          <p data-reveal="">
            I took a more visual approach with NASA Explorer, turning daily
            astronomy photos into a gallery you can browse by date. I’m
            especially interested in accessible interfaces and the software
            architecture behind them.
          </p>
          <a href="#projects" data-reveal="">
            Explore my projects <ArrowDownRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
