import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Clock,
  DoorOpen,
  MessageCircle,
  ScanLine,
  ShieldCheck,
  ShoppingBasket,
  Smartphone,
  Sparkles,
} from "lucide-react";

import logo from "@/assets/avant-mercado-logo.webp.asset.json";
import heroVideo from "@/assets/container-loop.mp4.asset.json";
import heroImage from "@/assets/container-dusk.webp.asset.json";
import interiorImage from "@/assets/market-interior.webp.asset.json";
import checkoutImage from "@/assets/self-checkout.webp.asset.json";
import { HeroVideo } from "@/components/site/HeroVideo";
import { ProposalForm } from "@/components/site/ProposalForm";
import { Button } from "@/components/ui/button";

const TITLE = "Avant Mercado — mercado autônomo em container para condomínios";
const DESCRIPTION =
  "Mercado autônomo em container dentro do seu condomínio: compras a qualquer hora, sem filas, com pagamento pelo celular e instalação sem custo para o condomínio. Peça uma proposta.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WHATSAPP_DISPLAY = "(34) 99194-3804";
const WHATSAPP_URL = `https://wa.me/5534991943804?text=${encodeURIComponent(
  "Olá! Quero saber mais sobre a Avant Mercado no meu condomínio.",
)}`;

const highlights = [
  { icon: Clock, title: "Aberto 24 horas", text: "Todos os dias, inclusive feriados." },
  { icon: DoorOpen, title: "A poucos passos", text: "Dentro do condomínio, sem sair de casa." },
  { icon: Smartphone, title: "Pague pelo celular", text: "Sem filas e sem atendentes." },
];

const steps = [
  {
    icon: DoorOpen,
    title: "Entre",
    text: "O morador acessa o container a qualquer hora do dia ou da noite.",
  },
  {
    icon: ShoppingBasket,
    title: "Escolha",
    text: "Bebidas, lanches, mercearia, congelados, itens de limpeza, de utilidade e de emergência nas prateleiras.",
  },
  {
    icon: ScanLine,
    title: "Pague",
    text: "É só passar os produtos no autoatendimento e pagar em segundos, no cartão ou Pix.",
  },
];

const residentBenefits = [
  "Compras de última hora sem pegar o carro",
  "Funciona de madrugada, no fim de semana e no feriado",
  "Pagamento rápido, direto no autoatendimento",
];

const condoBenefits = [
  "Instalação sem custo para o condomínio",
  "Container pronto, sem obra nas áreas comuns",
  "Operação e reposição por conta da Avant",
  "Mais comodidade e valor para o condomínio",
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#topo" className="shrink-0" aria-label="Avant Mercado — início">
            <img src={logo.url} alt="Avant Mercado" width={800} height={254} className="h-11 w-auto" />
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#como-funciona" className="transition-colors hover:text-foreground">
              Como funciona
            </a>
            <a href="#vantagens" className="transition-colors hover:text-foreground">
              Vantagens
            </a>
          </nav>
          <Button asChild variant="brand">
            <a href="#proposta">Pedir proposta</a>
          </Button>
        </div>
      </header>

      <main id="topo">
        <section className="relative isolate overflow-hidden">
          <img
            src={heroImage.url}
            alt="Container da Avant Mercado iluminado em roxo no pátio de um condomínio ao anoitecer"
            fetchPriority="high"
            width={1600}
            height={900}
            className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
          />
          <HeroVideo src={heroVideo.url} poster={heroImage.url} />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />

          <div className="mx-auto flex min-h-[min(calc(100svh-4rem),50rem)] max-w-6xl flex-col justify-center px-5 py-20">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-primary-glow/50 bg-primary/20 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="size-3.5" aria-hidden />
              Mercado autônomo em container
            </p>
            <h1 className="max-w-3xl font-display text-5xl leading-[1.02] font-extrabold italic sm:text-6xl lg:text-7xl">
              O mercado que mora no{" "}
              <span className="bg-(image:--gradient-brand) bg-clip-text text-transparent">
                seu condomínio
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground/85">
              A Avant instala um mercado completo em container dentro do condomínio. Os
              moradores compram a qualquer hora, sem filas e sem sair de casa.
            </p>
            <p className="mt-4 flex items-center gap-2 font-semibold text-primary-glow">
              <ShieldCheck className="size-5 shrink-0" aria-hidden />
              Instalação sem custo para o condomínio.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="brand" size="xl">
                <a href="#proposta">Quero no meu condomínio</a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href="#como-funciona">Ver como funciona</a>
              </Button>
            </div>
          </div>
        </section>

        <section aria-label="Destaques" className="border-y border-border bg-card">
          <ul className="mx-auto grid max-w-6xl gap-px sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-4 px-5 py-7">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-(image:--gradient-brand)">
                  <Icon className="size-6" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold italic">{title}</p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="como-funciona" className="mx-auto max-w-6xl px-5 py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-widest text-primary-glow uppercase">
                Como funciona
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold italic sm:text-5xl">
                Três passos e a compra está feita
              </h2>
              <ol className="mt-10 grid gap-8">
                {steps.map(({ icon: Icon, title, text }, index) => (
                  <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                    <span className="flex size-12 items-center justify-center rounded-full border border-primary-glow/60 font-display text-xl font-bold italic text-primary-glow">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2 text-xl font-semibold">
                        <Icon className="size-5 text-primary-glow" aria-hidden />
                        {title}
                      </h3>
                      <p className="mt-1 text-muted-foreground">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <img
              src={interiorImage.url}
              alt="Interior do mercado em container com prateleiras, geladeiras e autoatendimento"
              loading="lazy"
              width={1472}
              height={1104}
              className="aspect-4/3 w-full rounded-xl border border-border object-cover shadow-(--shadow-glow)"
            />
          </div>
        </section>

        <section id="vantagens" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
            <img
              src={checkoutImage.url}
              alt="Moradora pagando as compras pelo celular no autoatendimento"
              loading="lazy"
              width={1472}
              height={1104}
              className="aspect-4/3 w-full rounded-xl border border-border object-cover"
            />
            <div>
              <p className="text-sm font-semibold tracking-widest text-primary-glow uppercase">
                Vantagens
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold italic sm:text-5xl">
                Bom para quem mora, simples para quem administra
              </h2>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <BenefitList icon={ShoppingBasket} title="Para os moradores" items={residentBenefits} />
                <BenefitList icon={Building2} title="Para o condomínio" items={condoBenefits} />
              </div>
            </div>
          </div>
        </section>

        <section id="proposta" className="mx-auto max-w-6xl px-5 py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <p className="text-sm font-semibold tracking-widest text-primary-glow uppercase">
                Proposta
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold italic sm:text-5xl">
                Leve a Avant para o seu condomínio
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Conte um pouco sobre o condomínio e nossa equipe entra em contato para apresentar
                a proposta. Não cobramos pela instalação do mercado no condomínio.
              </p>
              <p className="mt-8 flex items-start gap-3 text-sm text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary-glow" aria-hidden />
                Seus dados são usados apenas para responder a este pedido.
              </p>
              <div className="mt-10 border-t border-border pt-8">
                <p className="text-sm text-muted-foreground">Prefere conversar agora?</p>
                <Button asChild variant="whatsapp" size="xl" className="mt-3">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden />
                    WhatsApp {WHATSAPP_DISPLAY}
                  </a>
                </Button>
              </div>
            </div>
            <ProposalForm />
          </div>
        </section>
      </main>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Avant Mercado pelo WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        <MessageCircle className="size-7" aria-hidden />
      </a>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-10 sm:flex-row sm:items-center">
          <img
            src={logo.url}
            alt="Avant Mercado"
            loading="lazy"
            width={800}
            height={254}
            className="h-12 w-auto"
          />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Avant Mercado. Mercado autônomo em container para
            condomínios.
          </p>
        </div>
      </footer>
    </div>
  );
}

function BenefitList({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof Building2;
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-lg font-semibold">
        <Icon className="size-5 text-primary-glow" aria-hidden />
        {title}
      </h3>
      <ul className="mt-4 grid gap-3 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
            <span className="mt-2 size-1.5 rounded-full bg-primary-glow" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
