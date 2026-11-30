import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Route as IndexRoute } from "@/routes/index";
import { Route as WhatsRoute } from "@/routes/api/public/whatsapp";

const NUMERO = "5584999690799";

type Handler = (opts: { request: Request }) => Promise<Response>;

const abrirConversa = async (chave: string) => {
  const handlers = (WhatsRoute.options as unknown as { server: { handlers: { GET: Handler } } })
    .server.handlers;
  return handlers.GET({
    request: new Request(`http://localhost/api/public/whatsapp?m=${encodeURIComponent(chave)}`),
  });
};

describe("Botão de WhatsApp sem exibir o telefone na página", () => {
  const pagina = () => {
    const Componente = IndexRoute.options.component as () => React.ReactElement;
    return renderToString(createElement(Componente));
  };

  it("não escreve o número nem um link wa.me no HTML da página", () => {
    const html = pagina();

    expect(html).not.toContain(NUMERO);
    expect(html).not.toContain("wa.me");
    expect(html).toContain("/api/public/whatsapp");
  });

  it("escreve o endereço do botão sem acentos na categoria Nosso Espaço", () => {
    expect(pagina()).toContain("/api/public/whatsapp?m=nosso-espaco");
  });

  it("o endereço do botão abre a conversa com a mensagem de orçamento", async () => {
    const res = await abrirConversa("orcamento");

    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(
      `https://wa.me/${NUMERO}?text=${encodeURIComponent(
        "Olá, Jerônimo Recepções! Conheci o espaço pelo site e gostaria de informações e orçamento para meu evento.",
      )}`,
    );
  });

  it("a mensagem muda conforme a categoria da foto", async () => {
    const res = await abrirConversa("15-anos");

    expect(res.headers.get("location")).toBe(
      `https://wa.me/${NUMERO}?text=${encodeURIComponent(
        "Olá! Vi as fotos de festa de 15 anos no site e gostaria de informações e orçamento.",
      )}`,
    );
  });

  it("uma categoria desconhecida ainda abre a conversa com a mensagem padrão", async () => {
    const res = await abrirConversa("nao-existe");

    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toContain(
      encodeURIComponent("Conheci o espaço pelo site"),
    );
  });
});
