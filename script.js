// Counter functionality
let count = 0;
const countDisplay = document.getElementById('count');
const decreaseBtn = document.getElementById('decrease');
const resetBtn = document.getElementById('reset');
const increaseBtn = document.getElementById('increase');

decreaseBtn.addEventListener('click', () => {
    count--;
    updateCount();
});

resetBtn.addEventListener('click', () => {
    count = 0;
    updateCount();
});

increaseBtn.addEventListener('click', () => {
    count++;
    updateCount();
});

function updateCount() {
    countDisplay.textContent = count;
    
    // Add visual feedback
    countDisplay.style.transform = 'scale(1.2)';
    countDisplay.style.transition = 'transform 0.2s';
    
    setTimeout(() => {
        countDisplay.style.transform = 'scale(1)';
    }, 200);
}

// Greeting functionality
const greetBtn = document.getElementById('greet');
const greetingText = document.getElementById('greeting');

const greetings = [
    "Hello! 👋",
    "Hi there! 😊",
    "Hey! How's it going? 🌟",
    "Nice to see you! ✨",
    "Welcome! 🎉"
];

greetBtn.addEventListener('click', () => {
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    greetingText.textContent = randomGreeting;
    
    // Add fade-in effect
    greetingText.style.opacity = '0';
    greetingText.style.transition = 'opacity 0.5s';
    
    setTimeout(() => {
        greetingText.style.opacity = '1';
    }, 10);
});

// Color picker functionality
const colorPicker = document.getElementById('colorPicker');
const changeColorBtn = document.getElementById('changeColor');

changeColorBtn.addEventListener('click', () => {
    const selectedColor = colorPicker.value;
    
    // Change body background with smooth transition
    document.body.style.transition = 'background 0.5s ease';
    document.body.style.background = `linear-gradient(135deg, ${selectedColor} 0%, #764ba2 100%)`;
    
    // Show feedback
    changeColorBtn.textContent = 'Color Changed!';
    changeColorBtn.style.background = selectedColor;
    
    setTimeout(() => {
        changeColorBtn.textContent = 'Change Background';
        changeColorBtn.style.background = '';
    }, 2000);
});

// Add page load animation
window.addEventListener('load', () => {
    document.querySelector('.container').style.opacity = '0';
    document.querySelector('.container').style.transform = 'translateY(20px)';
    document.querySelector('.container').style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    setTimeout(() => {
        document.querySelector('.container').style.opacity = '1';
        document.querySelector('.container').style.transform = 'translateY(0)';
    }, 100);
});

