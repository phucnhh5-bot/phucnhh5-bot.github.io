const root = document.documentElement;
const modeButton = document.querySelector('#mode');
const paletteButton = document.querySelector('#palette');
const colorBox = document.querySelector('#colors');

// Nhớ lựa chọn của người xem
function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { }
}

// Nút sáng / tối
function showModeIcon() {
    modeButton.textContent = root.dataset.mode === 'dark' ? '☀' : '☾';
}

modeButton.addEventListener('click', function () {
    root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
    save('mode', root.dataset.mode);
    showModeIcon();
});

// Nút mở bảng màu
paletteButton.addEventListener('click', function () {
    colorBox.hidden = !colorBox.hidden;
});

// Chọn một màu
colorBox.addEventListener('click', function (event) {
    const color = event.target.dataset.color;
    if (!color) return;
    root.dataset.theme = color;
    save('theme', color);
    colorBox.hidden = true;
});

// Bấm ra ngoài thì đóng bảng màu
document.addEventListener('click', function (event) {
    if (!event.target.closest('.menu-tools')) colorBox.hidden = true;
});

showModeIcon();