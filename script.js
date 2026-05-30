const botao = document.querySelector("button");

botao.addEventListener("click", () => {

    const dia = document.getElementById("dia").value;
    const mes = document.getElementById("mes").value;
    const ano = document.getElementById("ano").value;

    if(dia == "11" && mes == "01" && ano == "2025"){

        alert("Data correta ❤️");

    }else{

        alert("Data incorreta ❌");

    }

});