function criar(){

    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var senha = document.getElementById("senha").value;
    var telefone = document.getElementById("telefone").value;
    var senhaConfirmar = document.getElementById("senhaConfirmar").value;

    if (senha == senhaConfirmar){
        document.getElementById("Resposta1").innerHTML = "Conta criada com sucesso ✅ "+nome+" click para entrar";
    }else{
        document.getElementById("Resposta2").innerHTML = "⚠ Confirme a sua senha.Click para repetir";
    }
}
var Criar = document.getElementById("Criar");
Criar.onclick = criar();


