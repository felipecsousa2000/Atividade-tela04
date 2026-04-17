document.getElementById("btnCorrigir").addEventListener("click", corrigir);

function corrigir() {

    const respostas = {
        q1: "header",
        q2: "topo",
        q3: "card-box",
        q4: "text-align",
        q5: "background-color",
        q6: "input",
        q7: "textarea",
        q8: "hover",
        q9: "padding",
        q10: "border-radius",
        q11: "box-shadow",
        q12: "botoes"
    };

    let acertos = 0;
    let resultadoHTML = "";

    for (let i = 1; i <= 12; i++) {

        let respostaUsuario = document.getElementById("q" + i).value
            .toLowerCase()
            .trim();

        if (respostaUsuario === respostas["q" + i]) {
            acertos++;
            resultadoHTML += `<p class="correto">Questão ${i}: Correto </p>`;
        } else {
            resultadoHTML += `<p class="errado">Questão ${i}: Errado </p>`;
        }
    }

    resultadoHTML += `<p>Total de acertos: ${acertos}/12</p>`;

    document.getElementById("resultado").innerHTML = resultadoHTML;
}