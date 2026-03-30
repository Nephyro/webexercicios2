'use strict'

import { fazerCalculos } from "./funcaoTabuada.js"

const gerarTabuadas = document.getElementById('gerarTabuadas')

function preencherTabela() {
    const quantidade = Number(document.getElementById('quantidade').value)
    const tabelas = document.getElementById('tabela')

    // limpar a tabela
    tabelas.replaceChildren()

    // loop do 1 ao 10
    for(let i=1; i<=10; i++){
        
        const resultados = fazerCalculos(quantidade, i)

        const tr = document.createElement('tr')

        const tdNumeros = document.createElement('td')
        tdNumeros.textContent = i

        const tdAdicao = document.createElement('td')
        tdAdicao.textContent = resultados.soma

        const tdSub = document.createElement('td')
        tdSub.textContent = resultados.subtracao
        if(resultados.subtracao < 0){
            tdSub.style.color = "red"
        }

        const tdMult = document.createElement('td')
        tdMult.textContent = resultados.multiplicacao

        const tdDiv = document.createElement('td')
        tdDiv.textContent = resultados.divisao

        tr.replaceChildren(tdNumeros, tdAdicao, tdSub, tdMult, tdDiv)
        tabelas.appendChild(tr)
    }
}

gerarTabuadas.addEventListener('click', preencherTabela)