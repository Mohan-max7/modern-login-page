
const container = document.getElementById('container');

const registerButton = document.getElementById('register-button');
const loginButton = document.getElementById('login-button');

registerButton.addEventListener('click', () => {
    container.classList.add('active');
});

loginButton.addEventListener('click', () => {
    container.classList.remove('active');
});
