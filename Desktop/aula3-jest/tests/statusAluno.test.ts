import { statusAluno } from '../src/statusAluno'

describe('função statusAluno', () => {
    it('deve retornar aprovado quando nota >= 70 e frequência >= 75', () => {
        expect(statusAluno(80, 80)).toBe('aprovado')
    })

    it('deve lançar recuperação quando nota >= 70 e frequência < 75', () => {
        expect(() => statusAluno(80, 50)).toThrow('Recuperação')
    })

    it('deve lançar reprovado quando nota < 70', () => {
        expect(() => statusAluno(60, 90)).toThrow('reprovado')
    })
})