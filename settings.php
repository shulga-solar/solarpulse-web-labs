<section>
    <h2>Зворотній зв'язок (Техпідтримка)</h2>
    <form id="contactForm">
        <div>
            <label for="userName">Ваше ім'я:</label>
            <input type="text" id="userName" name="userName">
            <div class="error-msg" id="nameError">Помилка: мінімум 3 символи.</div>
        </div>
        <div>
            <label for="userEmail">Email:</label>
            <input type="text" id="userEmail" name="userEmail">
            <div class="error-msg" id="emailError">Помилка: введіть коректний email (з @ та доменом).</div>
        </div>
        <div>
            <label for="userMsg">Опис проблеми:</label>
            <textarea id="userMsg" name="userMsg" rows="4" style="width:100%; padding: 12px; background-color: #2A2A2A; color: #FFF; border: 1px solid #444; border-radius: 4px; font-family: inherit;"></textarea>
            <div class="error-msg" id="msgError">Помилка: повідомлення має бути не коротшим за 10 символів.</div>
        </div>
        <button type="submit">Відправити запит</button>
    </form>
    <div id="successMessage" class="success-msg">Форма успішно надіслана!</div>
</section>
<?php
$page_title = 'Налаштування';
include 'includes/header.php'; 

// Базова перевірка відправки форми на PHP
$message = '';
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $ip_address = htmlspecialchars($_POST['ip_address']);
    $refresh_rate = (int)$_POST['refresh_rate'];
    $message = "Налаштування збережено! IP: $ip_address, Оновлення: $refresh_rate сек.";
}
?>

<section>
    <h2>Налаштування підключення</h2>
    
    <?php if ($message): ?>
        <p style="color: green;"><strong><?php echo $message; ?></strong></p>
    <?php endif; ?>

    <form action="settings.php" method="POST">
        <div>
            <label for="ip_address">IP-адреса інвертора:</label>
            <input type="text" id="ip_address" name="ip_address" value="192.168.88.10" required>
        </div>
        <br>
        <div>
            <label for="refresh_rate">Інтервал опитування (сек):</label>
            <input type="number" id="refresh_rate" name="refresh_rate" value="5" min="1" max="60" required>
        </div>
        <br>
        <button type="submit">Зберегти налаштування</button>
    </form>
</section>

<?php include 'includes/footer.php'; ?>
