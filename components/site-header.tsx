"use client";
import { useEffect, useState, useRef } from "react";
import { FileText, Menu, X } from "lucide-react";
import { navigation, profile } from "@/data/profile";
import { useNavigationIndicator } from "./use-navigation-indicator";
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#about");
  const navRef = useRef<HTMLElement>(null);
  useNavigationIndicator(navRef, active, open);
  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;
    let rafId = 0;
    function updateActive() {
      rafId = 0;
      const scrollHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
      );
      if (window.innerHeight + window.scrollY >= scrollHeight - 40) {
        const last = "#" + sections[sections.length - 1].id;
        setActive((prev) => (prev === last ? prev : last));
        return;
      }
      const anchor = Math.min(320, window.innerHeight * 0.4);
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= anchor) {
          current = section;
        }
      }
      const next = "#" + current.id;
      setActive((prev) => (prev === next ? prev : next));
    }
    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    }
    function lockSectionIfVisible(id: string) {
      const target = "#" + id;
      setActive(target);
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            setActive(target);
            return;
          }
        }
        updateActive();
      });
    }
    function onOssTabChange() {
      lockSectionIfVisible("open-source");
    }
    function onSectionFilterChange(event: Event) {
      const id = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (id) lockSectionIfVisible(id);
    }
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("oss-tab-change", onOssTabChange);
    window.addEventListener("section-filter-change", onSectionFilterChange);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("oss-tab-change", onOssTabChange);
      window.removeEventListener("section-filter-change", onSectionFilterChange);
    };
  }, []);
  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="wordmark" href="#about">
          lalit<span>.dev</span>
        </a>
        <nav
          ref={navRef}
          id="main-nav"
          className={open ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
        >
          <span className="nav-indicator" aria-hidden="true" />
          {navigation.map((item) => (
            <a
              className={active === item.href ? "active" : ""}
              aria-current={active === item.href ? "location" : undefined}
              key={item.href}
              href={item.href}
              onClick={() => {
                setActive(item.href);
                setOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="github-link pressable"
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
        >
          <FileText size={16} />
          <span>Resume</span>
        </a>
        <button
          className="icon-button menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
