export function ehpar(number1:number) {
        if(number1 % 2 === 1) throw new Error('é impar')

        return number1
}