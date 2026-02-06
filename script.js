console.log("System Status: Online");

const btn = document.getElementById('action-btn');

btn.addEventListener('click', () => {
    btn.innerText = "ACCESS GRANTED";
    btn.style.backgroundColor = "#00f3ff";
    btn.style.color = "#000";
    
    setTimeout(() => {
        alert("Redirecting to mail client...");
    }, 500);
});

const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        console.log("Hovering over experience card");
    });
});