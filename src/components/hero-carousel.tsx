"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";

const SLIDES = [
  {
    kicker: "Ensamble a la medida",
    title: "Arma tu PC Gamer o Workstation ideal",
    text: "Componentes originales, ensamble profesional y asesoría experta.",
    image: "/products/15.webp",
    imageAlt: "Torre gamer ComputerX",
    primary: {
      label: "Cotizar mi PC por WhatsApp",
      href: whatsappLink(
        "Hola ComputerX, quiero cotizar un PC gamer o workstation.",
      ),
      external: true,
    },
    secondary: {
      label: "Ver PCs armados",
      href: "/catalogo?categoria=Computadores%20y%20Port%C3%A1tiles",
    },
  },
  {
    kicker: "Soporte técnico",
    title: "Mantenimiento y soporte técnico especializado",
    text: "Diagnóstico, limpieza, upgrades y recuperación de computadores y portátiles.",
    image: "/brand/servicio-mantenimiento.jpg",
    imageAlt: "Mantenimiento técnico de un portátil",
    cover: true,
    primary: {
      label: "Agendar revisión",
      href: whatsappLink(
        "Hola ComputerX, quiero agendar una revisión técnica.",
      ),
      external: true,
    },
    secondary: { label: "Ver servicios", href: "/#servicios" },
  },
  {
    kicker: "Listos para entregar",
    title: "Tarjetas, procesadores y portátiles",
    text: "Componentes originales para armar, mejorar o reemplazar tu equipo hoy.",
    image: "/products/80.webp",
    imageAlt: "Tarjeta gráfica",
    primary: {
      label: "Ver tarjetas gráficas",
      href: "/catalogo?categoria=Componentes%20de%20PC",
      external: false,
    },
    secondary: {
      label: "Ver procesadores",
      href: "/catalogo?categoria=Componentes%20de%20PC",
    },
  },
  {
    kicker: "Ingeniería civil",
    title: "Renders 3D y planos por metro cuadrado",
    text: "Renders, planos estructurales y arquitectónicos. Cotizas el metraje por WhatsApp.",
    image: "/brand/servicio-ingenieria.jpg",
    imageAlt: "Render 3D y planos de una vivienda",
    cover: true,
    primary: {
      label: "Cotizar un plano",
      href: whatsappLink(
        "Hola ComputerX, quiero cotizar renders o planos de ingeniería civil.",
      ),
      external: true,
    },
    secondary: { label: "Ver tarifas", href: "/#ingenieria" },
  },
  {
    kicker: "Software",
    title: "Office, AutoCAD, Revit y más",
    text: "Activación e instalación de Windows, Office y programas de diseño. Te confirmamos por WhatsApp.",
    image: "/brand/servicio-software.jpg",
    imageAlt: "Activación de Windows, Office y programas de diseño",
    cover: true,
    primary: {
      label: "Consultar una licencia",
      href: whatsappLink(
        "Hola ComputerX, quiero información de una activación o licencia.",
      ),
      external: true,
    },
    secondary: { label: "Ver licencias", href: "/#licencias" },
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const slide = SLIDES[index];

  function go(next: number) {
    setIndex((next + SLIDES.length) % SLIDES.length);
  }

  return (
    <section
      className="relative overflow-hidden"
      aria-roledescription="carrusel"
      aria-label="Promociones ComputerX"
    >
      <div className="relative mx-auto min-h-[32rem] max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-cx-cyan/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cx-purple/20 blur-3xl" />
        </div>

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-[0.12em] text-white sm:text-5xl">
              COMPUTER
              <span className="bg-gradient-to-b from-white to-cx-cyan bg-clip-text text-transparent">
                X
              </span>
            </h1>
            <p className="mt-2 text-xs tracking-[0.22em] text-white uppercase sm:text-sm">
              Transformando tu vida digital
            </p>
            <p className="mt-6 text-xs font-semibold tracking-[0.22em] text-cx-cyan uppercase">
              {slide.kicker}
            </p>
            <h2 className="mt-3 max-w-xl font-display text-2xl font-semibold leading-tight text-white sm:text-4xl">
              {slide.title}
            </h2>
            <p className="mt-4 max-w-xl text-base text-cx-muted sm:text-lg">
              {slide.text}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {slide.primary.external ? (
                <a
                  href={slide.primary.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-cx-cyan px-5 py-3 font-display text-sm font-semibold text-cx-bg transition hover:bg-white"
                >
                  {slide.primary.label}
                </a>
              ) : (
                <Link
                  href={slide.primary.href}
                  className="rounded-xl bg-cx-cyan px-5 py-3 font-display text-sm font-semibold text-cx-bg transition hover:bg-white"
                >
                  {slide.primary.label}
                </Link>
              )}
              <Link
                href={slide.secondary.href}
                className="rounded-xl border border-white/70 px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {slide.secondary.label}
              </Link>
            </div>
          </div>

          <div
            className={`relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 ${
              "cover" in slide && slide.cover
                ? "aspect-[4/3] bg-black"
                : "aspect-square bg-white"
            }`}
          >
            <Image
              key={slide.image}
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              className={
                "cover" in slide && slide.cover ? "object-cover" : "object-contain p-6"
              }
              sizes="(max-width: 1024px) 80vw, 420px"
            />
          </div>
        </div>

        <div className="relative mt-8 flex items-center justify-between gap-4">
          <div className="flex gap-2">
            {SLIDES.map((item, i) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Ir al banner ${i + 1}: ${item.title}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition ${
                  i === index ? "w-8 bg-cx-cyan" : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Banner anterior"
              onClick={() => go(index - 1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-lg text-white transition hover:border-cx-cyan hover:text-cx-cyan"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Banner siguiente"
              onClick={() => go(index + 1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-lg text-white transition hover:border-cx-cyan hover:text-cx-cyan"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
