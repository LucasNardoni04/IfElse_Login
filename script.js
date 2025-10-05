let user = prompt("Usuário: ")
let senha = prompt("Senha: ")

if (user == "lucas"){
    if (senha == "nardo123"){
        window.location.href = "logado.html";
    }else{
        document.getElementById("naoLogado").innerHTML += "Usuário ou senha incorreta!"
    }
}else{
        document.getElementById("naoLogado").innerHTML += "Usuário ou senha incorreta!"
    }