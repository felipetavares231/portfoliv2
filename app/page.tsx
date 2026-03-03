import { FeaturedWork, OtherWork } from "@/components/project-grid";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-20 font-sans sm:px-12 md:py-32">
      <header className="mb-20 max-w-xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Tavares
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Developer & designer crafting thoughtful digital experiences. Focused
          on clean code, intuitive interfaces, and meaningful work.
        </p>
      </header>

      <div className="space-y-20">
        <FeaturedWork />
        <OtherWork />
      </div>
    </main>
  );
}
