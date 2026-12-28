$(document).ready(function () {
    setInterval(function () {
        alert('Please, use me...');
    }, 30000);

    $('#calcForm').on('submit', function (e) {
        e.preventDefault();

        const leftVal = $('#left').val().trim();
        const rightVal = $('#right').val().trim();
        const op = $('#operator').val();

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
});
