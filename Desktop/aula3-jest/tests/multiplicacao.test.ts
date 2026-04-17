import {multiplicacao} from '../src/Multiplicacao'

test('deve multiplicar dois numeros', () => {
    expect(multiplicacao(2,3)).toBe(6)
})