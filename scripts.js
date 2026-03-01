function generateNumber() {
    const min = parseInt(document.getElementById('min').value);
    const max = parseInt(document.getElementById('max').value);
    const result = Math.floor(Math.random() * (max - min + 1)) + min;
    alert(`O número sorteado é: ${result}`);
}