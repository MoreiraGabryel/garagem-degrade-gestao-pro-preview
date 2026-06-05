import logoUrl from "/assets/Logo.jpg";
import { appointments, barbers, clients, flow, metrics, services } from "../data/mockData.js";

const navItems = ["Agenda", "Barbeiros", "Serviços", "Clientes", "Relatórios"];

function DashboardShell() {
  return (
    <main className="min-h-screen bg-[#080706] text-ivory">
      <Header />
      <section className="px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[260px_1fr]">
          <Sidebar />
          <div className="space-y-6">
            <HeroPanel />
            <MetricsGrid />
            <AgendaPanel />
            <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
              <BarbersPanel />
              <ServicesPanel />
            </div>
            <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
              <ClientsPanel />
              <FlowPanel />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Header() {
  return (
    <header className="border-b border-white/10 bg-ink-950/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8 lg:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Garagem do Degrade">
          <img
            src={logoUrl}
            alt="Logo Garagem do Degrade"
            className="h-10 w-10 shrink-0 rounded-lg border border-gold-500/25 object-cover sm:h-11 sm:w-11"
          />
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-bold uppercase tracking-[0.12em] text-gold-300 sm:text-sm sm:tracking-[0.16em]">
              Garagem do Degrade
            </p>
            <p className="text-xs text-muted">Prévia Gestão Pro</p>
          </div>
        </a>
        <a
          href="#agenda"
          className="rounded-full border border-gold-500/30 px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-gold-300 transition hover:bg-gold-500/10 sm:px-4 sm:tracking-[0.14em]"
        >
          Ver agenda
        </a>
      </div>
    </header>
  );
}

function Sidebar() {
  return (
    <aside className="hidden rounded-lg border border-white/10 bg-white/[0.04] p-4 lg:block">
      <div className="rounded-lg bg-gold-500/10 p-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Sistema próprio</p>
        <h1 className="mt-3 font-display text-2xl font-semibold leading-tight">Gestão Pro para barbearia</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Painel visual para organizar agenda, equipe, serviços e relacionamento.
        </p>
      </div>
      <nav className="mt-5 space-y-2" aria-label="Navegação da prévia">
        {navItems.map((item, index) => (
          <a
            key={item}
            href={`#${slugify(item)}`}
            className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition ${
              index === 0 ? "bg-gold-400 text-ink-950" : "text-muted hover:bg-white/[0.06] hover:text-ivory"
            }`}
          >
            {item}
            <span>{String(index + 1).padStart(2, "0")}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}

function HeroPanel() {
  return (
    <section id="top" className="rounded-lg border border-gold-500/20 bg-premium-radial p-4 shadow-premium sm:p-7 lg:p-9">
      <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
        <div>
          <p className="section-kicker">Prévia para cliente</p>
          <h2 className="mt-4 font-display text-[2rem] font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Uma nova versão do sistema da barbearia, com painel próprio e operação organizada
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
            Esta tela demonstra como a versão Gestão Pro poderia funcionar: agenda centralizada, área dos barbeiros,
            cadastro de serviços, histórico de clientes e visão diária da operação.
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-ink-950/70 p-5">
          <p className="text-sm font-semibold text-muted">Resumo de hoje</p>
          <div className="mt-4 space-y-3">
            <CompactMetric label="Próximo atendimento" value="09:00 - Rafael" />
            <CompactMetric label="Barbeiro" value="Caramelo" />
            <CompactMetric label="Status" value="Confirmado" highlight />
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricsGrid() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Indicadores da gestão">
      {metrics.map((metric) => (
        <article key={metric.label} className="surface-card p-5">
          <p className="text-sm text-muted">{metric.label}</p>
          <p className="mt-3 font-display text-3xl font-bold text-ivory">{metric.value}</p>
          <p className="mt-2 text-sm font-semibold text-gold-300">{metric.detail}</p>
        </article>
      ))}
    </section>
  );
}

function AgendaPanel() {
  return (
    <section id="agenda" className="surface-card scroll-mt-8 p-4 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="section-kicker">Agenda</p>
          <h2 className="mt-3 font-display text-2xl font-semibold">Atendimentos do dia</h2>
        </div>
        <button className="w-full rounded-full bg-gold-400 px-5 py-3 text-sm font-bold text-ink-950 transition hover:bg-gold-300 sm:w-auto">
          Novo agendamento
        </button>
      </div>

      <div className="mt-5 grid gap-3 md:hidden">
        {appointments.map((item) => (
          <article key={`${item.time}-${item.client}`} className="rounded-lg border border-white/10 bg-black/20 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-2xl font-bold text-gold-300">{item.time}</p>
                <h3 className="mt-2 font-semibold text-ivory">{item.client}</h3>
                <p className="text-xs text-muted">{item.phone}</p>
              </div>
              <StatusPill status={item.status} />
            </div>
            <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 text-sm">
              <MobileDetail label="Serviço" value={item.service} />
              <MobileDetail label="Barbeiro" value={item.barber} />
              <MobileDetail label="Pagamento" value={item.payment} />
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[760px] border-separate border-spacing-y-3 text-left">
          <thead className="text-xs uppercase tracking-[0.14em] text-muted">
            <tr>
              <th className="px-4">Horário</th>
              <th className="px-4">Cliente</th>
              <th className="px-4">Serviço</th>
              <th className="px-4">Barbeiro</th>
              <th className="px-4">Status</th>
              <th className="px-4">Pagamento</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((item) => (
              <tr key={`${item.time}-${item.client}`} className="bg-black/20">
                <td className="rounded-l-lg border-y border-l border-white/10 px-4 py-4 font-display text-lg font-bold text-gold-300">
                  {item.time}
                </td>
                <td className="border-y border-white/10 px-4 py-4">
                  <p className="font-semibold">{item.client}</p>
                  <p className="text-xs text-muted">{item.phone}</p>
                </td>
                <td className="border-y border-white/10 px-4 py-4 text-sm text-ivory/85">{item.service}</td>
                <td className="border-y border-white/10 px-4 py-4 text-sm text-ivory/85">{item.barber}</td>
                <td className="border-y border-white/10 px-4 py-4">
                  <StatusPill status={item.status} />
                </td>
                <td className="rounded-r-lg border-y border-r border-white/10 px-4 py-4 text-sm text-muted">
                  {item.payment}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function BarbersPanel() {
  return (
    <section id="barbeiros" className="surface-card scroll-mt-8 p-5 sm:p-6">
      <p className="section-kicker">Barbeiros</p>
      <h2 className="mt-3 font-display text-2xl font-semibold">Equipe e disponibilidade</h2>
      <div className="mt-5 grid gap-3">
        {barbers.map((barber) => {
          const percent = Math.round((barber.booked / (barber.booked + barber.free)) * 100);
          return (
            <article key={barber.name} className="rounded-lg border border-white/10 bg-black/20 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold">{barber.name}</h3>
                  <p className="mt-1 text-sm text-muted">{barber.specialty}</p>
                </div>
                <span className="rounded-full bg-gold-500/10 px-3 py-1 text-xs font-bold text-gold-300">
                  {barber.schedule}
                </span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-gradient-to-r from-bronze-400 to-gold-300" style={{ width: `${percent}%` }} />
              </div>
              <p className="mt-3 text-sm text-muted">
                {barber.booked} horários ocupados - {barber.free} disponíveis
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ServicesPanel() {
  return (
    <section id="servicos" className="surface-card scroll-mt-8 p-5 sm:p-6">
      <p className="section-kicker">Serviços</p>
      <h2 className="mt-3 font-display text-2xl font-semibold">Catálogo configurável</h2>
      <div className="mt-5 grid gap-3">
        {services.map((service) => (
          <div
            key={service.name}
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/20 p-4"
          >
            <div>
              <p className="font-semibold">{service.name}</p>
              <p className="text-sm text-muted">{service.duration}</p>
            </div>
            <p className="font-display text-xl font-bold text-gold-300">{service.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ClientsPanel() {
  return (
    <section id="clientes" className="surface-card scroll-mt-8 p-5 sm:p-6">
      <p className="section-kicker">Clientes</p>
      <h2 className="mt-3 font-display text-2xl font-semibold">Histórico de relacionamento</h2>
      <div className="mt-5 space-y-3">
        {clients.map((client) => (
          <article key={client.name} className="rounded-lg border border-white/10 bg-black/20 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold">{client.name}</h3>
                <p className="mt-1 text-sm text-muted">
                  {client.totalVisits} visitas - última: {client.lastVisit}
                </p>
              </div>
              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-bold text-gold-300">
                {client.tag}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FlowPanel() {
  return (
    <section id="relatorios" className="surface-card scroll-mt-8 p-5 sm:p-6">
      <p className="section-kicker">Fluxo operacional</p>
      <h2 className="mt-3 font-display text-2xl font-semibold">Como a versão Pro funcionaria</h2>
      <div className="mt-5 grid gap-3">
        {flow.map((item, index) => (
          <div key={item} className="flex gap-4 rounded-lg border border-white/10 bg-black/20 p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 font-bold text-gold-300">
              {index + 1}
            </span>
            <p className="text-sm leading-6 text-ivory/85">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CompactMetric({ label, value, highlight = false }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-black/20 p-3">
      <p className="text-sm text-muted">{label}</p>
      <p className={`text-right text-sm font-bold ${highlight ? "text-emerald-300" : "text-ivory"}`}>{value}</p>
    </div>
  );
}

function MobileDetail({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <p className="text-muted">{label}</p>
      <p className="max-w-[58%] text-right font-semibold text-ivory/90">{value}</p>
    </div>
  );
}

function StatusPill({ status }) {
  const isConfirmed = status === "Confirmado";
  const isPending = status === "Pendente";

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        isConfirmed
          ? "bg-emerald-400/10 text-emerald-300"
          : isPending
            ? "bg-gold-500/10 text-gold-300"
            : "bg-white/[0.06] text-ivory/80"
      }`}
    >
      {status}
    </span>
  );
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default DashboardShell;
