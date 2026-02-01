document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('med-form');
    const uploadSection = document.getElementById('upload-section');
    const radioReceita = document.getElementsByName('receita');
    const successMsg = document.getElementById('success-msg');

    // Lógica para mostrar/esconder upload de receita
    radioReceita.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'sim') {
                uploadSection.classList.remove('hidden');
            } else {
                uploadSection.classList.add('hidden');
            }
        });
    });

    // Simulação de envio
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Aqui você capturaria os dados para enviar via API ou Email
        const nome = document.getElementById('nome').value;
        const medicamento = document.getElementById('medicamento').value;

        // Esconde o formulário e mostra mensagem de sucesso
        form.classList.add('hidden');
        successMsg.classList.remove('hidden');

        // Configura o link do WhatsApp (Opcional: enviar os dados já formatados)
        const zapBtn = document.getElementById('whatsapp-direct');
        const msgTexto = encodeURIComponent(`Olá, sou ${nome}. Acabei de solicitar o medicamento ${medicamento} pelo site.`);
        zapBtn.href = `https://wa.me/5500999999999?text=${msgTexto}`; // Substituir pelo número real
    });
});