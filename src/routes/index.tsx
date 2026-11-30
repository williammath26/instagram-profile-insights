import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const INSTAGRAM_URL = "https://www.instagram.com/jeronimorecepcoes/";
// O número de WhatsApp fica apenas no servidor (src/routes/api/public/whatsapp.ts).
// Os botões apontam para este endereço, que abre a conversa sem exibir o telefone.
const waLink = (chave: string) => `/api/public/whatsapp?m=${chave}`;
const slugCategoria = (cat: string) =>
  cat
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, "-");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jerônimo Recepções | Festas em Natal-RN" },
      { name: "description", content: "Conheça a Jerônimo Recepções em Natal-RN. Veja nossa galeria e visite nosso Instagram para conferir mais fotos. Solicite seu orçamento pelo WhatsApp." },
      { property: "og:title", content: "Jerônimo Recepções | Festas em Natal-RN" },
      { property: "og:description", content: "Festas inesquecíveis em Natal-RN. Peça seu orçamento pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Categoria = "Todos" | "Infantil" | "15 Anos" | "Casamentos" | "Gastronomia" | "Nossa Equipe" | "Nosso Espaço";
const categorias: Categoria[] = ["Todos", "Infantil", "15 Anos", "Casamentos", "Gastronomia", "Nossa Equipe", "Nosso Espaço"];

const fotos: { src: string; alt: string; cat: Exclude<Categoria, "Todos"> }[] = [
  { src: "/gallery/15-anos/15anos-01.webp", alt: "Decoração e celebração de festa de 15 anos", cat: "15 Anos" },
  { src: "/gallery/15-anos/15anos-02.webp", alt: "Decoração e celebração de festa de 15 anos", cat: "15 Anos" },
  { src: "/gallery/15-anos/15anos-03.webp", alt: "Decoração e celebração de festa de 15 anos", cat: "15 Anos" },
  { src: "/gallery/15-anos/15anos-04.webp", alt: "Decoração e celebração de festa de 15 anos", cat: "15 Anos" },
  { src: "/gallery/15-anos/15anos-05.webp", alt: "Decoração e celebração de festa de 15 anos", cat: "15 Anos" },
  { src: "/gallery/15-anos/15anos-06.webp", alt: "Decoração e celebração de festa de 15 anos", cat: "15 Anos" },
  { src: "/gallery/15-anos/15anos-07.webp", alt: "Decoração e celebração de festa de 15 anos", cat: "15 Anos" },
  { src: "/gallery/15-anos/15anos-08.webp", alt: "Decoração e celebração de festa de 15 anos", cat: "15 Anos" },
  { src: "/gallery/casamentos/casamento-01.webp", alt: "Cerimônia e recepção de casamento", cat: "Casamentos" },
  { src: "/gallery/casamentos/casamento-02.webp", alt: "Cerimônia e recepção de casamento", cat: "Casamentos" },
  { src: "/gallery/casamentos/casamento-03.webp", alt: "Cerimônia e recepção de casamento", cat: "Casamentos" },
  { src: "/gallery/casamentos/casamento-04.webp", alt: "Cerimônia e recepção de casamento", cat: "Casamentos" },
  { src: "/gallery/gastronomia/comida-01.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-02.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-03.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-04.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-05.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-06.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-07.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-08.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-09.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-10.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/gastronomia/comida-11.webp", alt: "Buffet e gastronomia para eventos", cat: "Gastronomia" },
  { src: "/gallery/equipe/equipe-01.webp", alt: "Equipe da Jerônimo Recepções em evento", cat: "Nossa Equipe" },
  { src: "/gallery/equipe/equipe-02.webp", alt: "Equipe da Jerônimo Recepções em evento", cat: "Nossa Equipe" },
  { src: "/gallery/nosso-espaco/espaco1-01.webp", alt: "Ambiente decorado da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco1-02.webp", alt: "Ambiente decorado da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-01.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-02.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-03.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-04.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-05.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-06.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-07.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-08.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-09.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-10.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-11.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/nosso-espaco/espaco2-12.webp", alt: "Área externa e estrutura da Jerônimo Recepções", cat: "Nosso Espaço" },
  { src: "/gallery/infantil/infantil-01.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" },
  { src: "/gallery/infantil/infantil-02.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" },
  { src: "/gallery/infantil/infantil-03.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" },
  { src: "/gallery/infantil/infantil-04.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" },
  { src: "/gallery/infantil/infantil-05.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" },
  { src: "/gallery/infantil/infantil-06.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" },
  { src: "/gallery/infantil/infantil-07.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" },
  { src: "/gallery/infantil/infantil-08.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" },
  { src: "/gallery/infantil/infantil-09.webp", alt: "Decoração e celebração de festa infantil", cat: "Infantil" }
];

function WhatsIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Index() {
  const [ativa, setAtiva] = useState<Categoria>("Todos");
  const [fotoAberta, setFotoAberta] = useState<number | null>(null);
  const visiveis = ativa === "Todos" ? fotos : fotos.filter((f) => f.cat === ativa);
  const orcamento = waLink("orcamento");
  const abrirFoto = (foto: { src: string; alt: string; cat: Exclude<Categoria, "Todos"> }) =>
    setFotoAberta(fotos.findIndex((item) => item.src === foto.src));
  const navegarFoto = (direcao: number) =>
    setFotoAberta((atual) => atual === null ? null : (atual + direcao + fotos.length) % fotos.length);
  const fotoAtual = fotoAberta === null ? undefined : fotos[fotoAberta];
  const numeroDaFoto = fotoAberta === null ? 0 : fotoAberta + 1;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#inicio" className="font-display text-xl font-semibold tracking-tight">
            Jerônimo <span className="text-accent-gold">Recepções</span>
          </a>
          <div className="flex items-center gap-2">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Visite nosso Instagram"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-3 py-2 text-sm font-medium transition hover:border-primary hover:text-primary">
              <InstagramIcon className="h-5 w-5" /><span className="hidden sm:inline">Instagram</span>
            </a>
            <a href={orcamento} target="_blank" rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90">
              <WhatsIcon className="h-4 w-4" /> Orçamento
            </a>
          </div>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden">
        <img src="/gallery/nosso-espaco/espaco2-05.webp" alt="Área externa da Jerônimo Recepções" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-6xl px-5 py-28 sm:py-40">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent-gold">Festas em Natal-RN</p>
          <h1 className="max-w-2xl font-display text-5xl leading-[1.05] text-hero-foreground sm:text-7xl">
            Sua festa, do jeito que você sonhou.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-hero-foreground/85">
            Um espaço para celebrar aniversários, 15 anos, casamentos e momentos que merecem ficar na memória. Conheça um pouco do nosso trabalho e imagine sua comemoração aqui.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={orcamento} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-4 font-semibold text-whatsapp-foreground shadow-glow transition hover:scale-[1.02]">
              <WhatsIcon className="h-5 w-5" /> Pedir orçamento no WhatsApp
            </a>
            <a href="#galeria" className="inline-flex items-center rounded-full border border-hero-foreground/40 px-7 py-4 font-medium text-hero-foreground transition hover:bg-hero-foreground/10">
              Ver galeria
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-hero-foreground/40 px-7 py-4 font-medium text-hero-foreground transition hover:bg-hero-foreground/10">
              <InstagramIcon className="h-5 w-5" /> Mais fotos no Instagram
            </a>
          </div>
        </div>
      </section>

      <section id="espaco" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-accent-gold">Um lugar para celebrar</p>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">Conheça o espaço onde seus momentos ganham vida.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Cada comemoração tem seu próprio encanto. Explore as imagens do Jerônimo Recepções, conheça os ambientes e veja registros de eventos realizados por aqui.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Quer conhecer o local pessoalmente? Fale com nossa equipe e consulte as opções para a data da sua festa.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={waLink("visita")} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-whatsapp-foreground transition hover:opacity-90">
              <WhatsIcon className="h-5 w-5" /> Agendar uma visita
            </a>
            <a href="#galeria" className="inline-flex items-center rounded-full border border-border px-6 py-3 font-medium transition hover:border-primary">Explorar fotos</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <img src="/gallery/nosso-espaco/espaco2-05.webp" alt="Vista do espaço do Jerônimo Recepções" loading="lazy" className="col-span-2 aspect-[16/9] w-full rounded-2xl object-cover" />
          <img src="/gallery/nosso-espaco/espaco1-01.webp" alt="Ambiente preparado para evento" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <img src="/gallery/nosso-espaco/espaco2-09.webp" alt="Detalhe da estrutura do espaço" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-10 text-center">
          <h2 className="font-display text-4xl sm:text-5xl">Nossas festas</h2>
          <p className="mt-3 text-muted-foreground">Veja registros reais de eventos, detalhes do espaço, gastronomia e nossa equipe. Toque em uma foto para ampliar.</p>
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
              <button type="button" onClick={() => abrirFoto(f)} aria-label={`Ampliar foto: ${f.alt}`} className="block w-full cursor-zoom-in text-left">
                <img src={f.src} alt={f.alt} loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
              </button>
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-caption-overlay p-4 text-hero-foreground">
                <span className="text-sm font-medium">{f.cat}</span>
                <a href={waLink(slugCategoria(f.cat))} target="_blank" rel="noreferrer"
                  className="rounded-full bg-whatsapp px-3 py-1 text-xs font-semibold text-whatsapp-foreground">
                  Fazer orçamento
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {fotoAtual && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label="Visualização da foto" onClick={() => setFotoAberta(null)}>
          <button type="button" onClick={() => setFotoAberta(null)} aria-label="Fechar foto" className="absolute right-4 top-4 z-10 rounded-full bg-white/15 px-4 py-2 text-2xl text-white hover:bg-white/25">×</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); navegarFoto(-1); }} aria-label="Foto anterior" className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-2xl text-white hover:bg-white/25">‹</button>
          <div className="flex max-h-full max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={fotoAtual.src} alt={fotoAtual.alt} className="max-h-[78vh] max-w-full rounded-lg object-contain" />
            <p className="mt-3 text-sm text-white/80">{fotoAtual.cat} · {numeroDaFoto} de {fotos.length}</p>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); navegarFoto(1); }} aria-label="Próxima foto" className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-2xl text-white hover:bg-white/25">›</button>
        </div>
      )}

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center">
          <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
            <InstagramIcon className="h-8 w-8" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl">Quer ver ainda mais momentos especiais?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Aqui no site você já conheceu um pouco do nosso trabalho. No Instagram há ainda mais fotos, vídeos, festas realizadas e detalhes do espaço.
            Visite <strong>@jeronimorecepcoes</strong>, siga nosso perfil, salve suas inspirações e fale com a gente para fazer seu orçamento.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground transition hover:opacity-90">
              <InstagramIcon className="h-5 w-5" /> Visitar nosso Instagram
            </a>
            <a href={orcamento} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3 font-semibold text-whatsapp-foreground transition hover:opacity-90">
              <WhatsIcon className="h-5 w-5" /> Fazer orçamento
            </a>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center">
          <h2 className="font-display text-4xl sm:text-5xl">O próximo momento especial pode ser o seu.</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Quer conhecer o espaço ou conversar sobre sua comemoração? Chame nossa equipe pelo WhatsApp.
            Para ver ainda mais fotos, vídeos e eventos realizados, visite também nosso Instagram.
          </p>
          <a href={orcamento} target="_blank" rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-whatsapp px-8 py-4 font-semibold text-whatsapp-foreground shadow-glow">
            <WhatsIcon className="h-5 w-5" /> Pedir orçamento
          </a>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">
        <div className="mb-2">Jerônimo Recepções · Momentos especiais merecem ser celebrados.</div>
        © {new Date().getFullYear()} Jerônimo Recepções · Natal-RN · 
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline">
          <InstagramIcon className="h-4 w-4" /> @jeronimorecepcoes
        </a>
      </footer>

      <a href={orcamento} target="_blank" rel="noreferrer" aria-label="Pedir orçamento pelo WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-glow transition hover:scale-105">
        <WhatsIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
