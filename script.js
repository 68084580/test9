document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if(name && email && message) {
        alert('ขอบคุณคุณ ' + name + '\nข้อมูลของคุณถูกส่งเรียบร้อยแล้ว');
        this.reset();
    } else {
        alert('กรุณากรอกข้อมูลให้ครบถ้วน');
    }
});