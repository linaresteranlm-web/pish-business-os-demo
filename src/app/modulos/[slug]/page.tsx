import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, CheckCircle2, Eye, Settings2, Sparkles, Workflow } from "lucide-react";
import { getModule, modules } from "../../data/platform-data";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const module = getModule(slug);

  if (!module) {
    return (
      <main className="min-h-screen bg-white">
        <div className="container py-24">
          <Link href="/" className="text-[#0757b8] font-black">← Volver</Link>
          <h1 className="mt-8 text-4xl font-black">Módulo no encontrado</h1>
        </div>
      </main>
    );
  }

  const Icon = module.icon;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#ffffff,#f8fbff)]">
      <header className="border-b border-slate-200 bg-white/85 backdrop-blur-xl">
        <nav className="container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 font-black text-[#0757b8]">
            <ArrowLeft size={18} /> Volver a la presentación
          </Link>
          <div className="flex items-center gap-5">
            <Image src="/brand/pish-logo.png" alt="PISH" width={70} height={28} className="h-7 w-auto object-contain" />
            <Image src="/brand/solint-logo-full.png" alt="SOLINT" width={170} height={70} className="logo-full" />
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden py-20">
        <div className="absolute left-[-120px] top-0 h-80 w-80 rounded-full bg-orange-100 blur-3xl" />
        <div className="absolute right-[-100px] top-0 h-96 w-96 rounded-full bg-blue-100 blur-3xl" />

        <div className="container relative z-10 grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <div className={`inline-flex items-center gap-3 rounded-full ${module.bg} px-5 py-3 text-sm font-black ${module.color}`}>
              <Icon size={20} />
              Módulo SOLINT ONE
            </div>

            <h1 className="mt-7 text-5xl font-black leading-tight text-[#071833] md:text-7xl">
              {module.title}
            </h1>

            <p className="mt-7 text-xl leading-9 text-slate-600">{module.intro}</p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/#demo" className="primary-btn px-7 py-4 text-sm">
                Solicitar demo <CalendarDays size={18} />
              </Link>
              <Link href="/#modulos" className="secondary-btn px-7 py-4 text-sm">
                Ver otros módulos
              </Link>
            </div>
          </div>

          <div className="card overflow-hidden rounded-[36px] p-8">
            <div className="rounded-[30px] bg-[linear-gradient(135deg,#f8fbff,#ffffff)] p-8">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-[28px] bg-white shadow-sm">
                <Icon size={46} className={module.color} />
              </div>
              <h2 className="mt-8 text-center text-3xl font-black text-[#071833]">{module.title}</h2>
              <p className="mx-auto mt-4 max-w-md text-center leading-7 text-slate-600">{module.short}</p>
              <div className="mt-8 grid gap-3">
                {module.clientWillSee.slice(0, 3).map((item) => (
                  <div key={item} className="rounded-2xl bg-white p-4 text-sm font-bold text-slate-700 shadow-sm">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div className="card rounded-[34px] p-8">
            <div className="flex items-center gap-3">
              <Eye className="text-[#0757b8]" />
              <h2 className="text-3xl font-black text-[#071833]">¿Qué encontrará el cliente aquí?</h2>
            </div>

            <div className="mt-7 grid gap-4">
              {module.clientWillSee.map((item) => (
                <div key={item} className="flex gap-3 rounded-2xl bg-blue-50 p-4 text-sm font-bold leading-6 text-[#071833]">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#22c55e]" size={18} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="card rounded-[34px] p-8">
            <div className="flex items-center gap-3">
              <Workflow className="text-[#ff6b00]" />
              <h2 className="text-3xl font-black text-[#071833]">¿Cómo funcionará?</h2>
            </div>

            <div className="mt-7 grid gap-4">
              {module.howItWorks.map((item, index) => (
                <div key={item} className="flex gap-4 rounded-2xl bg-orange-50 p-4 text-sm font-bold leading-6 text-[#071833]">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ff6b00] text-xs font-black text-white">
                    {index + 1}
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
