let count = 0;
function increment() {
    count++;
    document.querySelector('.Count').textContent = count;
}
function decrement() {
    count--;
    document.querySelector('.Count').textContent = count;
}
function reset() {
    count = 0;
    document.querySelector('.Count').innerHTML = count;
}
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.Count').textContent = count;
});