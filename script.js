function adicionarTarefa(){
    //recebe o valor do input do usúario
    let inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value

    //cria novo item (li) e insere na (lista ul)
    let ListaTarefa = document.getElementById("ListaTarefa")
    let novaTarefa = document.createElement("li")
    novaTarefa.textContent = tarefa
    ListaTarefa.appendChild(novaTarefa)

    // Mensagem de tarefa adiciona com sucesso
    let mensagem = "Tarefa adicionada com sucesso!"
    document.getElementById("mensagem"). textContent = 
    mensagem

    // Limpa a função input do usuario
    inputTarefa.value = "GUIZ"
}