import { createFileRoute } from "@tanstack/react-router";

// Endereço público que abre a conversa no WhatsApp.
// O número fica DENTRO do handler, portanto só existe no servidor:
// nada dele vai para o código que roda no navegador e nada é exibido na página.
export const Route = createFileRoute("/api/public/whatsapp")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const WHATSAPP_NUMBER = "5584999690799";

        const MENSAGEM_PADRAO =
          "Olá, Jerônimo Recepções! Conheci o espaço pelo site e gostaria de informações e orçamento para meu evento.";

        const mensagens: Record<string, string> = {
          orcamento: MENSAGEM_PADRAO,
          visita: "Olá! Gostaria de agendar uma visita para conhecer o espaço do Jerônimo Recepções.",
          infantil: "Olá! Vi as fotos de festa infantil no site e gostaria de informações e orçamento.",
          "15-anos": "Olá! Vi as fotos de festa de 15 anos no site e gostaria de informações e orçamento.",
          casamentos: "Olá! Vi as fotos de casamentos no site e gostaria de informações e orçamento.",
          gastronomia: "Olá! Vi as fotos da gastronomia no site e gostaria de informações e orçamento.",
          "nossa-equipe": "Olá! Vi as fotos da nossa equipe no site e gostaria de informações e orçamento.",
          "nosso-espaco": "Olá! Vi as fotos do espaço no site e gostaria de informações e orçamento.",
        };

        const { searchParams } = new URL(request.url);
        const chave = searchParams.get("m") ?? "orcamento";
        const texto = mensagens[chave] ?? MENSAGEM_PADRAO;

        return new Response(null, {
          status: 302,
          headers: {
            Location: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`,
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
