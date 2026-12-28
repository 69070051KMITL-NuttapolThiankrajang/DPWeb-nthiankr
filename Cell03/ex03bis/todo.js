$(document).ready(function () {
    const $ftList = $('#ft_list');
    const COOKIE_NAME = 'ft_todo_list';

    function saveCookies() {
        const items = [];
        $ftList.children('div').each(function () {
            items.push($(this).text());
        });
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
        const $div = $('<div></div>').text(text);
        $div.on('click', function () {
            if (confirm('Do you want to remove this TO DO?')) {
                $(this).remove();
                saveCookies();
            }
        });
        $ftList.prepend($div);
    }

    $('#newBtn').on('click', function () {
        const task = prompt('Enter a new TO DO:');
        if (task !== null && task.trim() !== '') {
            addTodoElement(task.trim());
            saveCookies();
        }
    });

    loadCookies();
});
