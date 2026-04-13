<?php 
$page_title = 'Головна';
include 'includes/header.php'; 
?>

<section>
    <h2>Загальний баланс потужності</h2>
    <img src="images/solar-scheme.png" alt="Схема потоків енергії гібридної СЕС" width="300">
    <ul>
        <li><strong>Генерація (Балкон):</strong> 450 Вт</li>
        <li><strong>Споживання будинку:</strong> 320 Вт</li>
        <li><strong>Статус міської мережі:</strong> Відключено</li>
    </ul>
</section>

<section>
    <h2>Акумуляторна батарея (16S LiFePO4 + JK-BMS)</h2>
    <ul>
        <li><strong>Рівень заряду (SoC):</strong> 84%</li>
        <li><strong>Загальна напруга збірки:</strong> 53.2 В</li>
        <li><strong>Дельта напруги комірок (ΔU):</strong> 0.012 В</li>
    </ul>
</section>

<?php include 'includes/footer.php'; ?>
