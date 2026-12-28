const ftList = document.getElementById('ft_list');
const newBtn = document.getElementById('newBtn');
const COOKIE_NAME = 'ft_todo_list';

function saveCookies() {
    const items = [];
    const divs = ftList.getElementsByTagName('div');
    for (let i = 0; i < divs.length; i++) {
        items.push(divs[i].textContent);
    }
    const jsonStr = encodeURIComponent(JSON.stringify(items));
    const d = new Date();
    d.setTime(d.getTime() + (365 * 24 * 60 * 60 * 1000));
    document.cookie = `${COOKIE_NAME}=${jsonStr}; expires=${d.toUTCString()}; path=/`;
}

function loadCookies() {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
        const c = cookies[i].trim();
        if (c.indexOf(COOKIE_NAME + '=') === 0) {
            const value = decodeURIComponent(c.substring(COOKIE_NAME.length + 1));
            try {
                const items = JSON.parse(value);
                for (let j = items.length - 1; j >= 0; j--) {
                    addTodoElement(items[j]);
                }
            } catch (e) {
                return;
            }
            break;
        }
    }
}

function addTodoElement(text) {
    const div = document.createElement('div');
    div.textContent = text;
    div.addEventListener('click', function () {
        if (confirm('Do you want to remove this TO DO?')) {
            ftList.removeChild(div);
            saveCookies();
        }
    });
    ftList.insertBefore(div, ftList.firstChild);
}

newBtn.addEventListener('click', function () {
    const task = prompt('Enter a new TO DO:');
    if (task !== null && task.trim() !== '') {
        addTodoElement(task.trim());
        saveCookies();
    }
});

loadCookies();
