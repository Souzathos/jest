import {validaridade} from '../src/ValidarIdade'

describe('Função validar idade', () => {
    it('Deve ser maior que 18 anos', () => {
        expect(validaridade(18)).toBeTruthy()
    })

    it('Não deve deixar passar menor de 18', () => {
        expect(validaridade(16)).toBeFalsy()
    })
})