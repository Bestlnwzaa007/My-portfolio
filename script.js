//const checkbox = document.getElementById('checkbox'); //คือคำสั่งให้ไปหาของในหน้าเว้ป หรือ document ที่มีป้ายชื่อว่า checkbox แล้วเอามาเก็บไว้ใน const checkbox

//checkbox.addEventListener('change', function() {
    //document.body.classList.toggle('dark-mode');
//}); 
// คือการเอา checkbox ที่เราเก็บไว้เมื่อกี้ มาดูว่าจะเกิดอีเว้นอะไรไหม ในที่นี้ของเราคือการกดปุ่มหรือรุปเดิมมั้นคือติ๊กถูก ถ้าเกิด หรือ change จะไปสั่งการฟังชั่น ทันที่
//คำสั่งคือ ให้ไปที่หน้าเว็ป ทั้งหน้า แล้วดูรายการหรือclasslist จากนั้นทำการเปลี่ยนหรือสับสวิตซ์ toggle ถ้ามี dark อยู่แล้วจะเอาออก ถ้าไม่มีจะเอาใส่ให้

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}
//

//เช็ตว่าหน้านี้มี ปุ่มสวิตซ์ไหม ต้องเช็คก่อนไม่งั้นโค้ดอาจจะพังได้ เพราะเราให้แค่หน้าแรกมีปุ่ม
const checkbox = document.getElementById('checkbox');
if (checkbox) {
    if(localStorage.getItem('theme') === 'dark') {
        checkbox.checked = true;
    }

    checkbox.addEventListener('change', function() {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme','dark');
        } else {
            localStorage.setItem('theme','light');
        }

    });

}