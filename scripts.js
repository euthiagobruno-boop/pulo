
    const valores = document.querySelectorAll(".campo input")
    const mensagem = document.getElementById("mensagem")
    const fechado = document.getElementById("cadeadoFechado")
    const aberto = document.getElementById("cadeadoAberto")
    const contador =document.getElementById("contador")

    let erros = Number(localStorage.getItem("erros")) || 0;




function enviar() {
    
    let codigo = ""

    valores.forEach((input) => {
        codigo += input.value;
    });

    console.log("Codigo digitando: ", codigo)

    if (codigo === "4444") {

        mensagem.textContent = "Senha Correta ! Bem-Vindo!"
        mensagem.style.color = "#22ff88"
        fechado.style.display = "none"
        aberto.style.display = "inline"

erros = 0;
localStorage.setItem("erros" , erros)
contador.textContent = ""


        setTimeout(() =>{
            window.location.href= "bemvindo.html";
        }, 1200);

    } else {
        mensagem.textContent = "Senha Incorreta !"
        mensagem.style.color = "#ff4444"
        fechado.style.display = "inline"
        aberto.style.display = "none"

        erros++;
            localStorage.setItem("erros", erros);
            contador.textContent= "voce errou a senha: " + erros + " vezes";
    };
}
   
   
   
   
   
   
    const inputs = document.querySelectorAll(".campo input")

    valores.forEach((input, index) => {
        input.addEventListener("input", () => {
            if (input.value.length === 1 && index <
                inputs.length - 1) {
                inputs[index + 1].focus();
            }

        })

        input.addEventListener("keydown", (e) => {
            if (e.key === "Backspace" &&
                input.value === "" && index > 0) {
                inputs[index - 1].focus();
            }
        }



        )

    });