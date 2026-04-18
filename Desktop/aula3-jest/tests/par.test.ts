import {ehpar} from '../src/Par'

describe('Função é par', () => {
    it('Deve retornar true para o numero par', () => {
        expect(ehpar(4)).toBeTruthy()
    })

    it('Deve retornar false para o numero ímpar', () => {
        expect(ehpar(3)).toBeFalsy()
    } )
})