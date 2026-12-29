// Regras de datas e disponibilidade. Datas são sempre texto AAAA-MM-DD.
// Cada linha da planilha representa a noite que começa naquele dia.

export const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]
const SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

export function iso(ano, mes, dia) {
  const d = new Date(ano, mes, dia)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}

function partes(data) {
  const [a, m, d] = data.split('-').map(Number)
  return [a, m - 1, d]
}

export function somarDias(data, n) {
  const [a, m, d] = partes(data)
  return iso(a, m, d + n)
}

export function diaDaSemana(data) {
  return new Date(...partes(data)).getDay()
}

export function contarNoites(entrada, saida) {
  return Math.round((Date.UTC(...partes(saida)) - Date.UTC(...partes(entrada))) / 86400000)
}

export function lerPlanilha(csv) {
  const mapa = {}
  for (const linha of csv.trim().split('\n').slice(1)) {
    const [data, situacao = ''] = linha.split(',').map((c) => c.replace(/"/g, '').trim())
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) continue
    const s = situacao.toLowerCase()
    if (/indispon|unavail|reserv|ocupad|bloque/.test(s)) mapa[data] = 'ocupada'
    else if (s === 'hot') mapa[data] = 'procurada'
    else mapa[data] = 'livre'
  }
  return mapa
}

// Data sem linha na planilha conta como livre, como no calendário original.
export const situacao = (mapa, data) => mapa[data] ?? 'livre'
export const noiteLivre = (mapa, data) => situacao(mapa, data) !== 'ocupada'

export function periodoLivre(mapa, entrada, saida) {
  for (let d = entrada; d < saida; d = somarDias(d, 1)) if (!noiteLivre(mapa, d)) return false
  return true
}

// O fim de semana só é alugado completo: entrada na sexta, saída no domingo à noite.
// Devolve o fim de semana a que o dia pertence, ou null de segunda a quinta.
export function fimDeSemanaDe(data) {
  const recuo = { 5: 0, 6: 1, 0: 2 }[diaDaSemana(data)]
  if (recuo === undefined) return null
  const entrada = somarDias(data, -recuo)
  return { entrada, saida: somarDias(entrada, 2) }
}

// O domingo é usado até a noite, então os três dias precisam estar livres.
export const fimDeSemanaLivre = (mapa, { entrada, saida }) => periodoLivre(mapa, entrada, somarDias(saida, 1))

// Primeiro fim de semana completo livre, em até um ano.
export function proximoFimDeSemana(mapa, hoje) {
  let sexta = somarDias(hoje, (5 - diaDaSemana(hoje) + 7) % 7)
  for (let i = 0; i < 52; i++, sexta = somarDias(sexta, 7)) {
    const fds = fimDeSemanaDe(sexta)
    if (fimDeSemanaLivre(mapa, fds)) return fds
  }
  return null
}

export function diaCurto(data) {
  const [, m, d] = partes(data)
  return `${SEMANA[diaDaSemana(data)]}, ${d} de ${MESES[m]}`
}

// Para espaços apertados: "sexta, 15 de jan"
export const diaBreve = (data) => diaCurto(data).replace(/( de ...).*/, '$1')

export const porExtenso = (data) => `${diaCurto(data)} de ${partes(data)[0]}`

export function periodoCurto(entrada, saida) {
  const [, m1, d1] = partes(entrada)
  const [, m2, d2] = partes(saida)
  return m1 === m2 ? `${d1} a ${d2} de ${MESES[m1]}` : `${d1} de ${MESES[m1]} a ${d2} de ${MESES[m2]}`
}

export const textoNoites = (n) => (n === 1 ? '1 noite' : `${n} noites`)

export function mensagemReserva(cabana, entrada, saida) {
  if (!entrada) return `Olá! Gostaria de reservar a ${cabana}. Podem me informar disponibilidade e valores?`
  const linhas = [`Olá! Gostaria de reservar a ${cabana}.`, '', `Entrada: ${porExtenso(entrada)}`]
  // O pacote do fim de semana vai até domingo à noite.
  const hora = saida && diaDaSemana(saida) === 0 ? ', à noite' : ''
  if (saida) linhas.push(`Saída: ${porExtenso(saida)}${hora}`, `Estadia: ${textoNoites(contarNoites(entrada, saida))}`)
  linhas.push('', 'Podem confirmar a disponibilidade e o valor?')
  return linhas.join('\n')
}
