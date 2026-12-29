import test from 'node:test'
import assert from 'node:assert/strict'
import * as d from '../src/lib/datas.js'

const csv = [
  'data,status,',
  '2027-01-08,indisponível ,',
  '2027-01-15,indisponivel,airbnb',
  '2027-01-16,,',
  '2027-01-22,hot,\r',
  '2027-01-23,available,',
  'lixo,indisponivel,',
].join('\n')

test('lê as variações usadas na planilha', () => {
  assert.deepEqual(d.lerPlanilha(csv), {
    '2027-01-08': 'ocupada', '2027-01-15': 'ocupada', '2027-01-16': 'livre',
    '2027-01-22': 'procurada', '2027-01-23': 'livre',
  })
})

test('a saída pode cair em dia ocupado, mas a noite não', () => {
  const m = d.lerPlanilha(csv)
  assert.equal(d.periodoLivre(m, '2027-01-13', '2027-01-15'), true)
  assert.equal(d.periodoLivre(m, '2027-01-14', '2027-01-16'), false)
})

test('acha o próximo fim de semana com sexta e sábado livres', () => {
  const m = d.lerPlanilha(csv)
  assert.deepEqual(d.proximoFimDeSemana(m, '2027-01-04'), { entrada: '2027-01-22', saida: '2027-01-24' })
  assert.deepEqual(d.proximoFimDeSemana({}, '2027-01-08'), { entrada: '2027-01-08', saida: '2027-01-10' })
  const cheio = Object.fromEntries(Array.from({ length: 400 }, (_, i) => [d.somarDias('2027-01-01', i), 'ocupada']))
  assert.equal(d.proximoFimDeSemana(cheio, '2027-01-01'), null)
})

test('vira mês e ano corretamente', () => {
  assert.equal(d.somarDias('2026-12-31', 1), '2027-01-01')
  assert.equal(d.contarNoites('2026-12-30', '2027-01-02'), 3)
  assert.equal(d.periodoCurto('2027-01-29', '2027-01-31'), '29 a 31 de janeiro')
  assert.equal(d.periodoCurto('2027-01-30', '2027-02-01'), '30 de janeiro a 1 de fevereiro')
})

test('mensagem leva cabana, entrada, saída e noites', () => {
  const t = d.mensagemReserva('Cabana Raízes', '2027-01-22', '2027-01-24')
  assert.match(t, /Cabana Raízes/)
  assert.match(t, /Entrada: sexta, 22 de janeiro de 2027/)
  assert.match(t, /Saída: domingo, 24 de janeiro de 2027, à noite\nEstadia: 2 noites/)
  assert.match(d.mensagemReserva('Cabana Raízes', '2027-01-18', '2027-01-20'), /Saída: quarta, 20 de janeiro de 2027\nEstadia/)
  assert.doesNotMatch(d.mensagemReserva('Cabana Pilar', '2027-01-22', null), /Saída/)
})
