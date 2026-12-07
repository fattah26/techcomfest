"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Button from "../ui/Button";

const navItems = [
  { label: "Beranda", href: "/", id: "beranda" },
  { label: "Fitur", href: "/#fitur", id: "fitur" },
  { label: "FAQ", href: "/#faq", id: "faq" },
];

export default function Navbar() {
  const [active, setActive] = useState("beranda");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navItems
      .filter((i) => i.id !== "beranda")
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 20);
        if (y < 100) setActive("beranda");
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-22.5 items-center justify-between px-30 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? "bg-white/95 shadow-sm" : "bg-transparent"
      }`}
    >
      <h1 className="text-h3">Techomfest</h1>

      <nav className="flex gap-8 text-body-lg">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={
              active === item.id
                ? "font-semibold text-brand"
                : "font-normal transition-colors hover:text-brand"
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex gap-4">
        <Button variant="ghost" href="/login">
          Masuk
        </Button>
        <Button href="/register">Mulai Gratis</Button>
      </div>
    </header>
  );
}
