import test, { beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import * as r from '../src/reserva.js'

// Janeiro de 2027: dia 4 é segunda; 8, 15, 22 e 29 são sextas.
const { reserva } = r
beforeEach(() => {
  r.limparDatas()
  reserva.hoje = '2027-01-04'
  reserva.agendas.raizes = { mapa: { '2027-01-15': 'ocupada' }, erro: false }
  reserva.agendas.pilar = { mapa: { '2027-01-12': 'ocupada' }, erro: false }
})
const dia = (n) => `2027-01-${String(n).padStart(2, '0')}`
const tocar = (id, ...dias) => dias.forEach((n) => r.escolherDia(id, dia(n)))
const escolha = () => [reserva.cabana, reserva.entrada && +reserva.entrada.slice(8), reserva.saida && +reserva.saida.slice(8)]
const mensagem = () => decodeURIComponent(r.linkReserva.value)

test('no meio da semana, o primeiro toque é a entrada e o segundo a saída', () => {
  tocar('pilar', 13)
  assert.deepEqual(escolha(), ['pilar', 13, null])
  tocar('pilar', 14)
  assert.deepEqual(escolha(), ['pilar', 13, 14])
  assert.match(mensagem(), /Cabana Pilar/)
})

for (const n of [15, 16, 17]) {
  test(`tocar no dia ${n} marca o fim de semana inteiro e explica`, () => {
    tocar('pilar', n)
    assert.deepEqual(escolha(), ['pilar', 15, 17])
    assert.match(reserva.aviso, /fim de semana/i)
    assert.match(mensagem(), /sexta, 15 de janeiro[^]*domingo, 17 de janeiro[^]*2 noites/)
  })
}

test('chegar antes e tocar em qualquer dia do fim de semana vai até domingo', () => {
  for (const n of [15, 16, 17]) {
    r.limparDatas()
    tocar('pilar', 14, n)
    assert.deepEqual(escolha(), ['pilar', 14, 17])
  }
})

test('depois do fim de semana marcado, segunda a quinta estica a saída uma vez', () => {
  tocar('pilar', 15, 19)
  assert.deepEqual(escolha(), ['pilar', 15, 19])
  tocar('pilar', 20)
  assert.deepEqual(escolha(), ['pilar', 20, null])
})

test('tocar em outro fim de semana troca, não emenda', () => {
  tocar('pilar', 15, 23)
  assert.deepEqual(escolha(), ['pilar', 22, 24])
})

test('atalho do topo também aceita esticar a saída', () => {
  r.escolherPeriodo('pilar', { entrada: dia(15), saida: dia(17) })
  tocar('pilar', 18)
  assert.deepEqual(escolha(), ['pilar', 15, 18])
})

test('fim de semana com uma noite ocupada fica todo indisponível', () => {
  for (const n of [15, 16, 17]) assert.equal(r.podeEscolher('raizes', dia(n)), false)
  assert.equal(r.tipoDoDia('raizes', dia(16)), 'incompleta')
  assert.equal(r.tipoDoDia('raizes', dia(17)), 'incompleta')
  assert.equal(r.tipoDoDia('raizes', dia(15)), 'ocupada')
  assert.equal(r.tipoDoDia('raizes', dia(18)), 'livre')
})

test('sexta ocupada por outro hóspede ainda serve de saída', () => {
  tocar('raizes', 13)
  assert.equal(r.podeEscolher('raizes', dia(15)), true)
  assert.equal(r.podeEscolher('raizes', dia(16)), false)
  tocar('raizes', 15)
  assert.deepEqual(escolha(), ['raizes', 13, 15])
})

test('fim de semana que já começou não pode mais ser marcado', () => {
  reserva.hoje = dia(9)
  assert.equal(r.podeEscolher('pilar', dia(9)), false)
  assert.equal(r.podeEscolher('pilar', dia(10)), false)
  assert.equal(r.tipoDoDia('pilar', dia(8)), 'passada')
})

test('noite ocupada no caminho recomeça no novo dia ou no novo fim de semana', () => {
  tocar('raizes', 13, 18)
  assert.deepEqual(escolha(), ['raizes', 18, null])
  assert.match(reserva.aviso, /noites ocupadas/)
  tocar('pilar', 11, 16)
  assert.deepEqual(escolha(), ['pilar', 15, 17])
})

test('tocar na outra cabana recomeça nela e avisa', () => {
  tocar('raizes', 6)
  tocar('pilar', 7)
  assert.deepEqual(escolha(), ['pilar', 7, null])
  assert.match(reserva.aviso, /Pilar/)
})

test('limpar solta a cabana e a mensagem fica genérica', () => {
  tocar('pilar', 15)
  r.limparDatas()
  assert.deepEqual(escolha(), [null, null, null])
  assert.doesNotMatch(mensagem(), /Pilar|Raízes|null|undefined/)
})
