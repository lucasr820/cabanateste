// Estado da reserva, compartilhado entre o topo da página e o calendário.
import { computed, reactive } from 'vue'
import { waLink } from './config.js'
import {
  fimDeSemanaDe, fimDeSemanaLivre, iso, lerPlanilha, mensagemReserva, noiteLivre,
  periodoLivre, proximoFimDeSemana, situacao, somarDias,
} from './lib/datas.js'

export const CABANAS = {
  raizes: {
    nome: 'Raízes',
    resumo: 'Rústica, a original',
    texto: 'A primeira unidade da Cabana do Park. Ambiente rústico, madeira original, banheira aquecida e aquela sensação de estar em plena natureza.',
    foto: 'raizfachada',
    alt: 'Fachada da Cabana Raízes, em madeira, com a banheira no jardim',
    planilha: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTDzJ1liKtRHtthJwohAGgO7Y7iamsYrLtKBA0A-qrhAo2han_04Wso18RyfqVrQIk-6OrtptJkZLNR/pub?gid=0&single=true&output=csv',
  },
  pilar: {
    nome: 'Pilar',
    resumo: 'Moderna, a mais nova',
    texto: 'A unidade mais nova, com design contemporâneo e acabamentos modernos. Sofisticação e conforto elevados para uma experiência ainda mais exclusiva.',
    foto: 'pilarfachada',
    alt: 'Fachada branca da Cabana Pilar, com porta de vidro e deck',
    planilha: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRQ8RG4EaT7gxcYp_zBjYi2y3WYs5_soFMZc1VIP-WiCsqTnCGSc5zMEmWHVUIJC4JxYAvbafpTDZTs/pub?output=csv',
  },
}

export const reserva = reactive({
  hoje: null, // só é conhecida no navegador do visitante
  cabana: null, // definida quando o cliente toca num dia
  entrada: null,
  saida: null,
  esticavel: false, // fim de semana recém-marcado: o próximo toque pode adiar a saída
  aviso: '',
  agendas: {
    raizes: { mapa: null, erro: false },
    pilar: { mapa: null, erro: false },
  },
})

export const linkReserva = computed(() => waLink(reserva.cabana
  ? mensagemReserva('Cabana ' + CABANAS[reserva.cabana].nome, reserva.entrada, reserva.saida)
  : 'Olá! Gostaria de fazer uma reserva na Cabana do Park. Podem me informar disponibilidade e valores?'))

export const fimDeSemana = (id) => {
  const { mapa } = reserva.agendas[id]
  return mapa && reserva.hoje ? proximoFimDeSemana(mapa, reserva.hoje) : null
}

async function carregar(id) {
  const alvo = reserva.agendas[id]
  try {
    const r = await fetch(CABANAS[id].planilha, { cache: 'no-store', signal: AbortSignal.timeout(15000) })
    if (!r.ok) throw new Error('HTTP ' + r.status)
    const mapa = lerPlanilha(await r.text())
    if (!Object.keys(mapa).length) throw new Error('planilha sem datas')
    alvo.mapa = mapa
    alvo.erro = false
    if (id === reserva.cabana) conferirDatas()
  } catch (e) {
    console.warn(`[agenda ${id}]`, e.message)
    // Mantém a última leitura boa. Sem nenhuma, o calendário avisa em vez de
    // mostrar tudo como livre.
    alvo.erro = !alvo.mapa
  }
}

export function atualizarAgendas() {
  const agora = new Date()
  reserva.hoje = iso(agora.getFullYear(), agora.getMonth(), agora.getDate())
  return Promise.all(Object.keys(CABANAS).map(carregar))
}

// Uma reserva feita enquanto o cliente escolhe derruba a escolha dele.
function conferirDatas() {
  const { cabana, entrada, saida } = reserva
  if (!entrada) return
  const { mapa } = reserva.agendas[cabana]
  const livre = saida ? periodoLivre(mapa, entrada, saida) : noiteLivre(mapa, entrada)
  if (livre) return
  limparDatas()
  reserva.aviso = `A ${CABANAS[cabana].nome} acabou de ficar ocupada nessas datas. Escolha outras no calendário.`
}

const AVISO_FDS = 'Fim de semana completo, até domingo à noite. Quer mais dias? Toque em outra saída.'

export function escolherPeriodo(id, { entrada, saida }) {
  Object.assign(reserva, { cabana: id, entrada, saida, esticavel: true, aviso: AVISO_FDS })
}

export function limparDatas() {
  Object.assign(reserva, { cabana: null, entrada: null, saida: null, esticavel: false, aviso: '' })
}

const faltaSaida = (id, data) =>
  reserva.cabana === id && reserva.entrada && !reserva.saida && data > reserva.entrada

// De segunda a quinta logo depois do fim de semana marcado.
const adiaSaida = (id, data) =>
  reserva.cabana === id && reserva.esticavel && data > reserva.saida && data <= somarDias(reserva.saida, 4)

// O que o toque num dia marcaria, ou null se ele não pode ser escolhido.
function planejar(id, data) {
  const { mapa } = reserva.agendas[id]
  const { hoje, entrada } = reserva
  if (!mapa || !hoje || data < hoje) return null
  const fds = fimDeSemanaDe(data)

  if (faltaSaida(id, data)) {
    if (fds && fimDeSemanaLivre(mapa, { entrada, saida: fds.saida })) return { entrada, saida: fds.saida, esticavel: true }
    // Um dia ocupado ainda serve de saída: o hóspede sai de manhã e o próximo
    // entra. No fim de semana, isso só vale para a sexta.
    if ((!fds || data === fds.entrada) && periodoLivre(mapa, entrada, data)) return { entrada, saida: data, esticavel: false }
  }
  if (adiaSaida(id, data) && periodoLivre(mapa, entrada, data)) return { entrada, saida: data, esticavel: false }
  if (fds) return fds.entrada >= hoje && fimDeSemanaLivre(mapa, fds) ? { ...fds, esticavel: true } : null
  return noiteLivre(mapa, data) ? { entrada: data, saida: null, esticavel: false } : null
}

export const podeEscolher = (id, data) => planejar(id, data) !== null

// O toque no dia já diz de qual cabana ele é.
export function escolherDia(id, data) {
  const plano = planejar(id, data)
  if (!plano) return
  let aviso = ''
  if (plano.esticavel) aviso = AVISO_FDS
  else if (faltaSaida(id, data) && !plano.saida) aviso = 'Há noites ocupadas nesse intervalo, então a entrada mudou para o novo dia.'
  else if (reserva.cabana && reserva.cabana !== id) aviso = `Você mudou para a Cabana ${CABANAS[id].nome}.`
  Object.assign(reserva, { cabana: id, ...plano, aviso })
}

// Como o dia aparece no calendário. Um dia livre de um fim de semana que não
// pode mais ser alugado completo é "incompleta", não livre.
export function tipoDoDia(id, data) {
  const { mapa } = reserva.agendas[id]
  if (data < reserva.hoje) return 'passada'
  const tipo = situacao(mapa, data)
  const fds = fimDeSemanaDe(data)
  if (tipo === 'ocupada' || !fds) return tipo
  return fds.entrada >= reserva.hoje && fimDeSemanaLivre(mapa, fds) ? tipo : 'incompleta'
}
