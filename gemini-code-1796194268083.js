document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const orderBtns = document.querySelectorAll('.order-btn');
    const orderModal = document.getElementById('orderModal');
    const closeModal = document.getElementById('closeModal');
    const selectedItemText = document.getElementById('selectedItemText');

    // 1. เพิ่มเงาให้ Sticky Navbar เมื่อเลื่อนหน้าจอลง
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. เปิด-ปิดเมนูบนมือถือ (Mobile Hamburger Menu)
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อกดเลือกลิงก์
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 3. ระบบเปิด Modal สั่งซื้อเมื่อคลิกปุ่มสินค้าหรือโปรโมชั่น
    orderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-item');
            selectedItemText.textContent = `รายการที่เลือก: ${itemName}`;
            orderModal.classList.add('active');
        });
    });

    // ปิด Modal เมื่อกดปุ่มกากบาท
    closeModal.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    // ปิด Modal เมื่อคลิกพื้นที่ด้านนอกกล่อง
    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('active');
        }
    });
});