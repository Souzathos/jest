import { calcularDesconto } from '../src/CalcularDesconto'

describe('Função calcularDesconto', () => {
    it('deve aplicar desconto quando valor for maior que 100', () => {
        expect(calcularDesconto(200)).toBe(180)
    })

    it('não deve aplicar desconto quando valor for menor ou igual a 100', () => {
        expect(calcularDesconto(100)).toBe(100)
    })
})