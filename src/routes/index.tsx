import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import patrulha from "../assets/patrulha-canina.jpg.asset.json";
import fachada from "../assets/fachada.jpg.asset.json";
import mar1 from "../assets/fundo-do-mar-1.jpg.asset.json";
import mar2 from "../assets/fundo-do-mar-2.jpg.asset.json";
import mar3 from "../assets/fundo-do-mar-3.jpg.asset.json";
import xvRosa from "../assets/quinze-anos-rosa.jpg.asset.json";
import xvEntrada from "../assets/quinze-anos-azul-entrada.jpg.asset.json";
import xvMesa from "../assets/quinze-anos-azul-mesa.jpg.asset.json";
import jardimAzul from "../assets/espaco-jardim-azul.jpg.asset.json";
import jardimNoite from "../assets/espaco-jardim-noite.jpg.asset.json";

const WHATSAPP_NUMBER = "5584999690799";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jerônimo Recepções | Festas em Natal-RN" },
      { name: "description", content: "Decoração e recepções para festas infantis, 15 anos, casamentos e eventos em Natal-RN. Peça seu orçamento pelo WhatsApp." },
      { property: "og:title", content: "Jerônimo Recepções | Festas em Natal-RN" },
      { property: "og:description", content: "Festas inesquecíveis em Natal-RN. Peça seu orçamento pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Categoria = "Todos" | "Infantil" | "15 Anos" | "Nosso Espaço";
const categorias: Categoria[] = ["Todos", "Infantil", "15 Anos", "Nosso Espaço"];

const fotos: { src: string; alt: string; cat: Exclude<Categoria, "Todos"> }[] = [
  { src: patrulha.url, alt: "Festa infantil de 2 anos com tema Patrulha Canina", cat: "Infantil" },
  { src: xvMesa.url, alt: "Mesa de 15 anos em azul e dourado com letreiro neon", cat: "15 Anos" },
  { src: mar3.url, alt: "Festa de 1 ano com tema Fundo do Mar", cat: "Infantil" },
  { src: xvRosa.url, alt: "Festa de 15 anos em rosa no salão e no jardim", cat: "15 Anos" },
  { src: jardimAzul.url, alt: "Jardim iluminado com mesas decoradas em azul", cat: "Nosso Espaço" },
  { src: mar1.url, alt: "Aniversariante na decoração Fundo do Mar", cat: "Infantil" },
  { src: xvEntrada.url, alt: "Entrada da festa de 15 anos com painel da aniversariante", cat: "15 Anos" },
  { src: jardimNoite.url, alt: "Mesas no jardim sob a árvore iluminada", cat: "Nosso Espaço" },
  { src: mar2.url, alt: "Doces personalizados com o nome do aniversariante", cat: "Infantil" },
  { src: fachada.url, alt: "Fachada da Jerônimo Recepções", cat: "Nosso Espaço" },
];

function WhatsIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

function Index() {
  const [ativa, setAtiva] = useState<Categoria>("Todos");
  const visiveis = ativa === "Todos" ? fotos : fotos.filter((f) => f.cat === ativa);
  const orcamento = waLink("Olá, Jerônimo Recepções! Gostaria de um orçamento para minha festa.");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#inicio" className="font-display text-xl font-semibold tracking-tight">
            Jerônimo <span className="text-accent-gold">Recepções</span>
          </a>
          <a href={orcamento} target="_blank" rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90">
            <WhatsIcon className="h-4 w-4" /> Orçamento
          </a>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden">
        <img src={patrulha.url} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-6xl px-5 py-28 sm:py-40">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent-gold">Festas em Natal-RN</p>
          <h1 className="max-w-2xl font-display text-5xl leading-[1.05] text-hero-foreground sm:text-7xl">
            Sua festa, do jeito que você sonhou.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-hero-foreground/85">
            Decoração, buffet e recepção para aniversários, 15 anos, casamentos e eventos. A gente cuida de cada detalhe.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={orcamento} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-4 font-semibold text-whatsapp-foreground shadow-glow transition hover:scale-[1.02]">
              <WhatsIcon className="h-5 w-5" /> Pedir orçamento no WhatsApp
            </a>
            <a href="#galeria" className="inline-flex items-center rounded-full border border-hero-foreground/40 px-7 py-4 font-medium text-hero-foreground transition hover:bg-hero-foreground/10">
              Ver galeria
            </a>
          </div>
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-10 text-center">
          <h2 className="font-display text-4xl sm:text-5xl">Nossas festas</h2>
          <p className="mt-3 text-muted-foreground">Escolha o tipo de evento e inspire-se.</p>
        </div>
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Tipos de evento">
          {categorias.map((c) => (
            <button key={c} role="tab" aria-selected={ativa === c} onClick={() => setAtiva(c)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                ativa === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"
              }`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((f) => (
            <figure key={f.src} className="group relative overflow-hidden rounded-2xl bg-muted">
              <img src={f.src} alt={f.alt} loading="lazy" 
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-caption-overlay p-4 text-hero-foreground">
                <span className="text-sm font-medium">{f.cat}</span>
                <a href={waLink(`Olá! Vi a galeria de ${f.cat} no site e gostaria de um orçamento.`)} target="_blank" rel="noreferrer"
                  className="rounded-full bg-whatsapp px-3 py-1 text-xs font-semibold text-whatsapp-foreground">
                  Quero uma assim
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center">
          <h2 className="font-display text-4xl sm:text-5xl">Vamos planejar sua festa?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Conte a data, o tipo de evento e o número de convidados. Respondemos rapidinho pelo WhatsApp.
          </p>
          <a href={orcamento} target="_blank" rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-whatsapp px-8 py-4 font-semibold text-whatsapp-foreground shadow-glow">
            <WhatsIcon className="h-5 w-5" /> Pedir orçamento
          </a>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">
        © {2026} Jerônimo Recepções · Natal-RN ·{" "}
        <a href="https://www.instagram.com/jeronimorecepcoes/" target="_blank" rel="noreferrer" className="underline">@jeronimorecepcoes</a>
      </footer>

      <a href={orcamento} target="_blank" rel="noreferrer" aria-label="Pedir orçamento pelo WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-glow transition hover:scale-105">
        <WhatsIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
