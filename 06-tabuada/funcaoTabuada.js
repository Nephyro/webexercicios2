'use strict'

export function fazerCalculos (quantidade, i){

    return {
        soma: quantidade + i,
        subtracao: quantidade - i,
        multiplicacao: quantidade * i,
        divisao: (quantidade / i).toFixed(2)
    }

}