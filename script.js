document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Sticky Navbar Shadow on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Hamburger Menu Toggle
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 3. Interactive Order Modal สำหรับปุ่มสั่งซื้อสินค้าและโปรโมชั่น
    const orderModal = document.getElementById('orderModal');
    const closeModal = document.getElementById('closeModal');
    const selectedItemName = document.getElementById('selectedItemName');
    const confirmOrderBtn = document.getElementById('confirmOrderBtn');
    const orderButtons = document.querySelectorAll('.order-btn');

    orderButtons.forEach(button => {
        button.addEventListener('click', () => {
            const itemName = button.getAttribute('data-item');
            selectedItemName.textContent = itemName;
            orderModal.classList.add('active');
        });
    });

    // ปิดหน้าต่าง Modal
    closeModal.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('active');
        }
    });

    confirmOrderBtn.addEventListener('click', () => {
        alert(`ขอบคุณที่สั่งซื้อ "${selectedItemName.textContent}" ทางร้านกำลังเตรียมทอดสดใหม่ร้อนๆ ให้คุณครับ!`);
        orderModal.classList.remove('active');
    });
});