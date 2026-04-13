document.addEventListener('DOMContentLoaded', () => {

    // 2.2. Динамічна зміна контенту (дата у футері)
    const footerP = document.querySelector('footer p');
    if (footerP) {
        const now = new Date();
        footerP.innerHTML += ` | Поточна дата: <strong>${now.toLocaleDateString()}</strong>`;
    }

    // 5. Робота з LocalStorage + 3.1 Подія кліку (Зміна теми)
    const themeToggleBtn = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme');
    
    // Перевіряємо пам'ять при завантаженні
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            // Зберігаємо вибір користувача
            const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
            localStorage.setItem('theme', theme);
        });
    }

    // 2.1 Маніпуляція елементами (додавання нового елемента)
    const mainContainer = document.querySelector('main');
    if (mainContainer) {
        const statusEl = document.createElement('p');
        statusEl.textContent = 'Система працює в штатному режимі. Зв\'язок з Deye 6kW встановлено.';
        statusEl.style.color = 'var(--accent-blue)';
        statusEl.style.textAlign = 'center';
        statusEl.style.fontWeight = 'bold';
        statusEl.style.width = '100%';
        mainContainer.append(statusEl);
    }

    // 2.2 Акордеон ("Показати більше")
    const firstSection = document.querySelector('section');
    if (firstSection) {
        const showMoreBtn = document.createElement('button');
        showMoreBtn.textContent = 'Показати технічні логі';
        showMoreBtn.style.marginTop = '15px';
        
        const hiddenText = document.createElement('div');
        hiddenText.textContent = 'RS485: OK | BMS: Опитування кожні 5 сек | Температура MB31: 22°C';
        hiddenText.style.display = 'none';
        hiddenText.style.marginTop = '10px';
        hiddenText.style.padding = '10px';
        hiddenText.style.backgroundColor = '#333';
        hiddenText.style.borderRadius = '4px';

        firstSection.appendChild(showMoreBtn);
        firstSection.appendChild(hiddenText);

        // Обробка кліку
        showMoreBtn.addEventListener('click', () => {
            if (hiddenText.style.display === 'none') {
                hiddenText.style.display = 'block';
                showMoreBtn.textContent = 'Приховати технічні логі';
            } else {
                hiddenText.style.display = 'none';
                showMoreBtn.textContent = 'Показати технічні логі';
            }
        });
    }

    // 3.2 Події миші (підсвітка меню через JS)
    const menuLinks = document.querySelectorAll('nav ul li a');
    menuLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.borderBottom = '2px solid var(--accent-yellow)';
            link.style.color = 'var(--accent-yellow)';
        });
        link.addEventListener('mouseleave', () => {
            link.style.borderBottom = 'none';
            link.style.color = ''; // Повернення до стилів CSS
        });
    });

    // 3.2 Відстеження натискань клавіш (зміна розміру шрифту стрілками)
    let currentFontSize = 16;
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') {
            currentFontSize += 1;
            document.body.style.fontSize = `${currentFontSize}px`;
        } else if (e.key === 'ArrowDown') {
            currentFontSize = Math.max(12, currentFontSize - 1); // Обмеження мінімуму
            document.body.style.fontSize = `${currentFontSize}px`;
        }
    });

    // 4. Валідація форми
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // 4.1 Заборона стандартної відправки

            let isValid = true;
            
            // Зчитування полів
            const nameInput = document.getElementById('userName');
            const emailInput = document.getElementById('userEmail');
            const msgInput = document.getElementById('userMsg');
            
            // Елементи помилок
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const msgError = document.getElementById('msgError');
            const successMsg = document.getElementById('successMessage');

            // Очищення попередніх станів
            [nameInput, emailInput, msgInput].forEach(el => el.classList.remove('input-error'));
            [nameError, emailError, msgError, successMsg].forEach(el => el.style.display = 'none');

            // Перевірка імені (>= 3 символи)
            if (nameInput.value.trim().length < 3) {
                nameInput.classList.add('input-error');
                nameError.style.display = 'block';
                isValid = false;
            }

            // Перевірка Email (регулярний вираз)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailInput.classList.add('input-error');
                emailError.style.display = 'block';
                isValid = false;
            }

            // Перевірка повідомлення (>= 10 символів)
            if (msgInput.value.trim().length < 10) {
                msgInput.classList.add('input-error');
                msgError.style.display = 'block';
                isValid = false;
            }

            // Якщо валідація успішна
            if (isValid) {
                console.log("Дані форми зібрано:", {
                    name: nameInput.value,
                    email: emailInput.value,
                    message: msgInput.value
                });
                contactForm.reset();
                successMsg.style.display = 'block';
            }
        });
    }
});
