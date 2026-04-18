export function statusAluno(nota: number, frequencia: number) {
    if (nota < 70) throw new Error("reprovado")

    if (nota >= 70 && frequencia < 75) {
        throw new Error("Recuperação")
    }

    return 'aprovado'
}