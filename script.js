document.getElementById('ff-form').addEventListener('submit', function(event) {
    const uid = document.getElementById('uid').value;
    const phone = document.getElementById('phone').value;

    // Validação simples do ID (deve ser numérico)
    if (uid.length < 5) {
        alert("Por favor, insira um ID de Free Fire válido.");
        event.preventDefault(); // Impede o envio
        return;
    }

    // Validação simples de telefone (pelo menos 10 digitos)
    if (phone.length < 10) {
        alert("Por favor, insira um número de WhatsApp válido com DDD.");
        event.preventDefault();
        return;
    }

    // Se tudo estiver ok, o FormSubmit processará o envio.
    // O botão mudará de texto para dar feedback visual
    const btn = document.querySelector('.btn-booyah span');
    btn.innerText = "ENVIANDO...";
});
