import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Route as IndexRoute } from "@/routes/index";

describe("Página inicial sem botões de WhatsApp", () => {
  const pagina = () => {
    const Componente = IndexRoute.options.component as () => React.ReactElement;
    return renderToString(createElement(Componente));
  };

  it("não exibe links, botões ou número de WhatsApp no HTML", () => {
    const html = pagina();

    expect(html).not.toContain("/api/public/whatsapp");
    expect(html).not.toContain("wa.me");
    expect(html).not.toContain("5584999690799");
    expect(html).not.toContain("Pedir orçamento no WhatsApp");
    expect(html).not.toContain("Agendar uma visita");
  });

  it("mantém o acesso ao Instagram e à galeria", () => {
    const html = pagina();

    expect(html).toContain("https://www.instagram.com/jeronimorecepcoes/");
    expect(html).toContain("Ver galeria");
    expect(html).toContain("Nossas festas");
  });
});
