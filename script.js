const addButton = document.querySelector('#addButton')
const removeButton = document.querySelector('#removeButton')
const tarefaInput =  document.querySelector('#tarefaInput')
const espacoDaLista = document.querySelector('#espacodalista')

let ul = null
let tarefaSelecionada = null

// criar lista somente se nao existir

function criarListaSeNaoExistir(){
    if (ul === null){
        ul = document.createElement('ul')
        ul.classList.add('list-content')
        espacoDaLista.appendChild(ul)
    }
}

//  selecionar tarefa

    function selecionarTarefa (li){
    if (tarefaSelecionada){
        tarefaSelecionada.classList.remove('selected')
    }
    tarefaSelecionada = li
    li.classList.add('selected')

}

// adicionar tarefa
function adicionarTarefa(){
    const texto = tarefaInput.value.trim()
    if(texto === '') return

    criarListaSeNaoExistir()

    const li = document.createElement('li')
    li.textContent = texto
    ul.appendChild(li)
    li.addEventListener('click', () => selecionarTarefa(li))
    tarefaInput.value = ''
}

// remover tarefa

function removerTarefa(){
    if(!tarefaSelecionada || !ul)
        return
    ul.removeChild(tarefaSelecionada)
    tarefaSelecionada = null
    
    if (ul.children.length === 0){
        espacoDaLista.removeChild(ul)
        ul = null
        
    }
}
addButton.addEventListener('click', adicionarTarefa)
removeButton.addEventListener('click', removerTarefa)
