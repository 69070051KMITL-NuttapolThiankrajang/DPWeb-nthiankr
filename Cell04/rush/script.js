// ค้นหาปุ่มที่มี id="theme-btn" ในไฟล์ HTML แล้วเก็บไว้ในตัวแปรชื่อ themeBtn
const themeBtn = document.getElementById('theme-btn');

// สั่งให้ปุ่มรอฟังเหตุการณ์ (Event) การ "คลิก" (click) เมื่อถูกคลิกให้ทำงานในฟังก์ชันนี้
themeBtn.addEventListener('click', function () {
    // สลับ (toggle) คลาสชื่อ 'dark-mode' ที่แท็ก <body>
    // ถ้ายังไม่มีคลาสนี้จะ "เพิ่ม" เข้าไป / ถ้ามีอยู่แล้วจะ "ลบ" ออก
    document.body.classList.toggle('dark-mode');

    // ตรวจสอบเงื่อนไขว่าตอนนี้ <body> มีคลาส 'dark-mode' อยู่หรือไม่
    if (document.body.classList.contains('dark-mode')) {
        // ถ้าอยู่ในโหมดมืด ให้เปลี่ยนข้อความบนปุ่มเป็น 'Light Mode' เพื่อบอกผู้ใช้ว่ากดอีกครั้งจะกลับไปโหมดสว่าง
        themeBtn.textContent = 'Light Mode';
    } else {
        // ถ้าไม่ได้อยู่ในโหมดมืด (เป็นโหมดสว่างอยู่) ให้เปลี่ยนข้อความบนปุ่มกลับเป็น 'Dark Mode'
        themeBtn.textContent = 'Dark Mode';
    }
});
