import {divisao} from '../src/Divisao'

describe('Função dividir', () => {
    it('deve dividir corretamente', () => {
        expect(divisao(10,2)).toBe(5)
    })

    it('Deve lançãr erro ao dividir por zero', () => {
        expect( divisao(10, 0)).toThrow()
    })
})