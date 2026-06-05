export const metrics = [
  { label: "Agendamentos hoje", value: "27", detail: "3 horários livres" },
  { label: "Clientes ativos", value: "186", detail: "42 retornos previstos" },
  { label: "Receita prevista", value: "R$ 2.840", detail: "agenda + planos" },
  { label: "Ocupação", value: "82%", detail: "equipe em operação" },
];

export const appointments = [
  {
    time: "09:00",
    client: "Rafael Almeida",
    phone: "(11) 98422-1030",
    service: "Corte degradê",
    barber: "Caramelo",
    status: "Confirmado",
    payment: "Paga no local",
  },
  {
    time: "10:30",
    client: "Diego Santos",
    phone: "(11) 97518-4412",
    service: "Barba completa",
    barber: "João",
    status: "Pendente",
    payment: "Aguardando confirmação",
  },
  {
    time: "14:00",
    client: "Marcos Lima",
    phone: "(11) 96570-9033",
    service: "Corte + Barba",
    barber: "Lucas",
    status: "Confirmado",
    payment: "Cliente assinante",
  },
  {
    time: "16:30",
    client: "Bruno Costa",
    phone: "(11) 98840-7701",
    service: "Sobrancelha",
    barber: "Caramelo",
    status: "Marcado",
    payment: "Paga no local",
  },
];

export const barbers = [
  { name: "Caramelo", specialty: "Degradê e navalhado", schedule: "09:00 - 19:00", booked: 9, free: 2 },
  { name: "João", specialty: "Barba e acabamento", schedule: "10:00 - 20:00", booked: 7, free: 4 },
  { name: "Lucas", specialty: "Corte social e combo", schedule: "12:00 - 21:00", booked: 6, free: 3 },
];

export const services = [
  { name: "Corte", duration: "40 min", price: "R$ 45" },
  { name: "Barba", duration: "35 min", price: "R$ 40" },
  { name: "Corte + Barba", duration: "70 min", price: "R$ 80" },
  { name: "Sobrancelha", duration: "15 min", price: "R$ 20" },
];

export const clients = [
  { name: "Rafael Almeida", lastVisit: "Hoje", totalVisits: 18, tag: "Cliente fiel" },
  { name: "Marcos Lima", lastVisit: "Hoje", totalVisits: 11, tag: "Assinante" },
  { name: "Diego Santos", lastVisit: "7 dias", totalVisits: 5, tag: "Retorno" },
];

export const flow = [
  "Cliente escolhe serviço, barbeiro, data e horário pelo celular",
  "Agenda bloqueia horários ocupados e mostra status para a equipe",
  "Barbeiro acessa sua própria agenda do dia em área restrita",
  "Gestor acompanha atendimentos, cancelamentos, faltas e histórico",
];
