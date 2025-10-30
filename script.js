function copiarCodigo() {
    const codigo = event.target.previousElementSibling.textContent;
    navigator.clipboard.writeText(codigo).then(() => {
        alert(`Código ${codigo} copiado com sucesso!`);
    }).catch(err => {
        alert('Erro ao copiar o código. Tente novamente.');
    });
}
