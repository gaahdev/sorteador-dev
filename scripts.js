function generateNumber() {
    const min = parseInt(document.getElementById('min').value);
    const max = parseInt(document.getElementById('max').value);

    if(min >= max) {
        alert('O número mínimo deve ser menor que o número máximo.');
        return;
    }


    const result = Math.floor(Math.random() * (max - min + 1)) + min;
    alert(`O número sorteado é: ${result}`);
}