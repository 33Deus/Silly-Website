const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
let noButtonMoved = false;

function saveResponse(answer) {
    const timestamp = new Date().toISOString();
    const data = {
        answer: answer,
        timestamp: timestamp,
        userAgent: navigator.userAgent,
        screenSize: `${window.innerWidth}x${window.innerHeight}`
    };
    
    localStorage.setItem('valentineResponse', JSON.stringify(data));
    console.log('Response saved:', data);
}

yesBtn.addEventListener('click', () => {
    saveResponse('yes');
    
    document.querySelector('.container').innerHTML = `
        <div class="emoji" style="font-size: 5em;">🎉</div>
        <h1 style="color: #ff6b6b;">YES!! 💕</h1>
        <p class="question">I knew you'd say yes!</p>
        <p style="font-size: 1.1em; margin-top: 20px; color: #636e72;">
            This is going to be amazing ❤️
        </p>
    `;
});

function moveNoButton() {
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    const maxX = window.innerWidth - btnWidth - 20;
    const maxY = window.innerHeight - btnHeight - 20;
    
    let randomX, randomY;
    let attempts = 0;
    
    do {
        randomX = Math.floor(Math.random() * maxX) + 10;
        randomY = Math.floor(Math.random() * maxY) + 10;
        attempts++;
    } while (
        attempts < 10 &&
        randomX > containerRect.left - 50 &&
        randomX < containerRect.right + 50 &&
        randomY > containerRect.top - 50 &&
        randomY < containerRect.bottom + 50
    );
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
    
    if (!noButtonMoved) {
        noButtonMoved = true;
        saveResponse('attempted_no');
    }
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});
