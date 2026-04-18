export function divisao(num1:number, num2:number) {
    if( num2 === 0) throw new Error('Impossivel dirigir por zero.')
    
    return num1/num2
}