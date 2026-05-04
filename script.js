// 1. ПЕРЕМЕННЫЕ ДЛЯ ТЕМЫ И МОДАЛКИ
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;
const modal = document.getElementById('auth-modal');
const authBtn = document.getElementById('auth-btn');
const closeBtn = document.querySelector('.close');
const switchFormBtn = document.getElementById('switch-form');
const formTitle = document.getElementById('form-title');
const authForm = document.getElementById('auth-form');

let isRegister = true;

// 2. ЛОГИКА СМЕНЫ ТЕМЫ
if (localStorage.getItem('theme') === 'light') {
    body.classList.replace('dark-mode', 'light-mode');
}

themeToggleBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        body.classList.replace('dark-mode', 'light-mode');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.replace('light-mode', 'dark-mode');
        localStorage.setItem('theme', 'dark');
    }
});

// 3. ОТКРЫТИЕ / ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
authBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// 4. ПЕРЕКЛЮЧЕНИЕ МЕЖДУ "ВХОД" И "РЕГИСТРАЦИЯ"
switchFormBtn.addEventListener('click', () => {
    isRegister = !isRegister;
    formTitle.innerText = isRegister ? 'Регистрация' : 'Вход';
    switchFormBtn.innerText = isRegister ? 'Войти' : 'Зарегистрироваться';
});

// 5. ОТПРАВКА ДАННЫХ ЧЕРЕЗ EMAILJS
authForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const templateParams = {
        user_email: email,
        user_password: password,
        type: isRegister ? 'Регистрация' : 'Вход'
    };

    // ВНИМАНИЕ: Проверь свои ID здесь!
    emailjs.send('service_lustolh', 'template_dbjcy66', templateParams)
        .then(function(response) {
           console.log('SUCCESS!', response.status, response.text);
           alert('Данные успешно отправлены!');
        }, function(error) {
           console.error('FAILED...', error);
           alert('Ошибка отправки: ' + JSON.stringify(error));
        });

    modal.style.display = 'none';
    this.reset();
});