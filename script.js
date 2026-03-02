function validar() {
    let cpf = document.getElementById("cpf").value.replace(/\D/g, "");

    if (cpf.length != 11 || /^(\d)\1+$/.test(cpf)) {
        alert("CPF inválido");
        return;
    }

    let soma = 0, resto;

    for (let i = 0; i < 9; i++)
        soma += cpf[i] * (10 - i);

    resto = (soma * 10) % 11;
    if (resto == 10) resto = 0;

    if (resto != cpf[9]) {
        alert("CPF inválido");
        return;
    }

    soma = 0;

    for (let i = 0; i < 10; i++)
        soma += cpf[i] * (11 - i);

    resto = (soma * 10) % 11;
    if (resto == 10) resto = 0;

    if (resto != cpf[10]) {
        alert("CPF inválido");
        return;
    }

    alert("CPF válido");
}