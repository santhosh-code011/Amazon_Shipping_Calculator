function subscribe() {
    const button = document.querySelector('.subscribe-button');

    if (button.innerText === 'Subscribe') {
        button.innerText = 'Subscribed';
        button.classList.add('subscribed');
    } else {
        button.innerText = 'Subscribe';
        button.classList.remove('subscribed');
    }
}

function calculateTotal() {
    const input = document.querySelector('.cost-input');

    let cost = Number(input.value);

    if (cost < 40) {
        cost += 10;
    }

    document.querySelector('.total-cost').innerHTML =
        `$${cost.toFixed(2)}`;
}

function handleCostKeydown(event) {
    if (event.key === 'Enter') {
        calculateTotal();
    }
}