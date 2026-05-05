function pegar(id) {
    return document.getElementById(id).value;
}

function exibir_dados() {
    let dados = {
        nome: pegar("nome"),
        sobrenome: pegar("sobrenome"),
        email: pegar("email"),
        senha: pegar("senha"),
        idade: pegar("idade"),
        telefone: pegar("telefone"),
        cidade: pegar("cidade"),
        estado: pegar("estado"),
        curso: pegar("curso"),
        sexo: pegar("sexo")
    };

    document.getElementById("dado").innerHTML = `
        Nome: ${dados.nome} ${dados.sobrenome} <br>
        Email: ${dados.email} <br>
        Idade: ${dados.idade} <br>
        Telefone: ${dados.telefone} <br>
        Cidade: ${dados.cidade} - ${dados.estado} <br>
        Curso: ${dados.curso} <br>
        Sexo: ${dados.sexo}
    `;
}