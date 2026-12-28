setInterval(function () {
    alert('Please, use me...');
}, 30000);

document.getElementById('calcForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const leftVal = document.getElementById('left').value.trim();
    const rightVal = document.getElementById('right').value.trim();
    const op = document.getElementById('operator').value;

    const intRegex = /^\d+$/;
    if (!intRegex.test(leftVal) || !intRegex.test(rightVal)) {
        alert('Error :(');
        return;
    }

    const a = parseInt(leftVal, 10);
    const b = parseInt(rightVal, 10);
    let result;

    if ((op === '/' || op === '%') && b === 0) {
        result = "It's over 9000!";
    } else if (op === '+') {
        result = a + b;
    } else if (op === '-') {
        result = a - b;
    } else if (op === '*') {
        result = a * b;
    } else if (op === '/') {
        result = a / b;
    } else if (op === '%') {
        result = a % b;
    }

    alert(result);
    console.log(result);
});
