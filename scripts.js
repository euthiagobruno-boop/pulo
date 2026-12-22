function enviar (){
    const valores = document.querySelectorAll(".campo input")
    const mensagem = document.getElementById("mensagem")
    let codigo = ""

    valores.forEach( (input) => {
        codigo += input.value;
    }) 

    console.log("Codigo digitando: ", codigo)

    if (codigo === "4444"){
        
        mensagem.textContent = "Senha Correta ! Bem-Vindo!"
        mensagem.style.color = "#22ff88"

    } else {
        mensagem.textContent = "Senha Incorreta ! tente Novamente"
        mensagem.style.color = "#ff4444"
    }
}




const inputs = document.querySelectorAll(".campo input")

inputs.forEach((input, index) => {
    input.addEventListener("input", () => {
        if (input.value.length=== 1 && index < 
            inputs.length -1 ) {
                inputs[index +1 ].focus();
            }

    })

    input.addEventListener("keydown", (e)=> 
        {
        if(e.key === "Backspace" && 
            input.value === "" && index >0) {
                inputs[index-1].focus();
            }
    }



)
    
});