document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

function changeChar(name, role, desc, imgSrc) {
    const charImg = document.getElementById('char-img');
    const charDetail = document.querySelector('.char-detail');

    charImg.classList.add('fade-out');
    charDetail.classList.add('fade-out');

    setTimeout(() => {
        document.getElementById('char-name').innerText = name;
        document.getElementById('char-role').innerText = role;
        document.getElementById('char-desc').innerText = desc;
        charImg.src = imgSrc;

        charImg.classList.remove('fade-out');
        charDetail.classList.remove('fade-out');
    }, 300);

    const buttons = document.querySelectorAll('.char-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toUpperCase() === name) {
            btn.classList.add('active');
        }
    });
}