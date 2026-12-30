const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "";
const WA_TEXT =
  "Hola, quiero el piloto de RepoSabueso (CLP $49.990). Repo: [pega la URL]. Stack: [ej. Next.js + Node].";
const WA_HREF = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;

const steps = [
  {
    n: "01",
    title: "Me mandas el repo y el stack",
    body: "Por WhatsApp: URL del repositorio (GitHub/GitLab) y el stack. Tú autorizas el acceso. Sin eso, no parto.",
  },
  {
    n: "02",
    title: "Cazo bugs en el código",
    body: "Reviso el repo con acceso que tú das. Busco fallos reales: lógica, estados, APIs, race conditions, errores que se van a producción.",
  },
  {
    n: "03",
    title: "Informe + hasta 3 PRs en 72h",
    body: "Te entrego un informe priorizado y abro hasta tres PRs con el arreglo. Si no hay nada accionable, no cobro.",
  },
];

const included = [
  "Revisión autorizada del código del repo web",
  "Informe claro, priorizado, en español",
  "Hasta 3 PRs con el arreglo",
  "Entrega en 72 horas hábiles",
  "Si no hay hallazgo accionable: no cobro",
];

const excluded = [
  "Pentest a sitios en producción",
  "Exploits, payloads o PoCs ofensivos",
  "Escaneo de sitios o IPs no autorizados",
  "Auditoría de infra, red o cloud",
  "Trabajo sin acceso explícito al repo",
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div className="grid-fade pointer-events-none absolute inset-0" />
      <div className="scan pointer-events-none absolute inset-0 opacity-40" />

      <header className="relative z-10 border-b border-line">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-mono text-sm tracking-tight">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" />
            RepoSabueso
          </a>
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm text-accent transition hover:bg-accent/20"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10 flex flex-1 flex-col">
        <section className="mx-auto w-full max-w-5xl px-5 pb-20 pt-16 sm:pt-24">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-accent">
            Chile · piloto · solo repos autorizados
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl">
            Encuentro y arreglo bugs en tu repo web antes de que lleguen a producción.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            72 horas. Informe + hasta 3 PRs. Si no hay nada accionable, no cobro.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={WA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-[#1a1408] transition hover:bg-[#f0c57a]"
            >
              Pedir piloto por WhatsApp
            </a>
            <p className="font-mono text-sm text-muted">
              CLP $49.990 · acceso al repo, no al sitio ajeno
            </p>
          </div>
        </section>

        <section className="border-y border-line bg-card/40">
          <div className="mx-auto grid w-full max-w-5xl gap-px px-5 py-16 sm:grid-cols-3">
            {steps.map((step) => (
              <article key={step.n} className="px-0 py-6 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0">
                <p className="font-mono text-xs text-accent">{step.n}</p>
                <h2 className="mt-3 text-lg font-medium tracking-tight">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-5xl gap-8 px-5 py-20 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-card p-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ok">
              Incluye
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              {included.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ok" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-card p-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-no">
              No incluye
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              {excluded.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-no" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-5 pb-20">
          <div className="overflow-hidden rounded-2xl border border-line bg-[#08090c]">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                Ejemplo · hallazgo de muestra
              </p>
              <span className="rounded-full border border-accent/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                ficticio
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-[#c8c3b4]">
{`# EJEMPLO — no es un repo real
severidad: media
archivo:  app/api/checkout/route.ts
título:   el stock se lee después de confirmar el pago

hallazgo:
  Dos checkouts simultáneos pueden vender más unidades
  de las que hay. El inventario se descuenta al final
  del handler, fuera de una transacción.

arreglo propuesto (PR):
  Reservar stock de forma atómica *antes* de cobrar.
  Si el pago falla, devolver la reserva.

esto es un ejemplo de formato de informe.
no es un exploit ni un PoC ofensivo.`}
            </pre>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-5 pb-20">
          <div className="rounded-2xl border border-accent/25 bg-accent/5 p-7">
            <h2 className="text-lg font-medium tracking-tight">Autorización</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
              Solo trabajo con dueños o mantenedores que me dan acceso al
              repositorio. No cazo bugs en sitios ajenos. No hago pentest. No
              escaneo hosts, IPs ni apps sin permiso escrito del dueño. Si no
              eres quien controla el repo, no es para ti.
            </p>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>RepoSabueso · Chile · piloto CLP $49.990</p>
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            WhatsApp
          </a>
        </div>
      </footer>
    </div>
  );
}
