document.addEventListener('DOMContentLoaded', () => {
    const destinationSelect = document.getElementById('destination');
    const peopleInput = document.getElementById('people');
    const nightsInput = document.getElementById('nights');
    const priceInput = document.getElementById('price');
    const totalPriceSpan = document.getElementById('totalPrice');
    const calcBtn = document.getElementById('calcBtn');

    // Цены за ночь для каждого направления (можешь поменять под себя)
    const destinationPrices = {
        kolomna: 3500,
        spaso:   3200,
        pechory: 3800,
        ladoga:  3600
    };

    function format(num) {
        return num.toLocaleString('ru-RU') + ' ₽';
    }

    function setPriceByDestination() {
        const dest = destinationSelect.value;
        const price = destinationPrices[dest] || 0;
        priceInput.value = price;
    }

    function calculate() {
        const people = Number(peopleInput.value) || 0;
        const nights = Number(nightsInput.value) || 0;
        const price = Number(priceInput.value) || 0;

        const total = people * nights * price;
        totalPriceSpan.textContent = format(total);
    }

    // смена местоназначения → подставляем цену и пересчитываем
    destinationSelect.addEventListener('change', () => {
        setPriceByDestination();
        calculate();
    });

    // кнопка "Рассчитать"
    calcBtn.addEventListener('click', calculate);

    // автопересчёт при изменении чисел
    [peopleInput, nightsInput].forEach(input => {
        input.addEventListener('input', calculate);
    });

    // первоначальная установка цены и расчёт
    setPriceByDestination();
    calculate();
});
