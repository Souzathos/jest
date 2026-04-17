import {subtracao} from '../src/Subtracao'

test('deve subtrair dois numeros', () => {
    expect(subtracao(2,3)).toBe(-1)
})