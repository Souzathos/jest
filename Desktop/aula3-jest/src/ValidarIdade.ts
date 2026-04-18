export function validaridade(idade: number):boolean {
    if(idade < 18) throw new Error('menor de idade')

    return true
}