document.addEventListener('DOMContentLoaded', () => {

    // 1. شاشة التحميل (Preloader)
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        }, 1000); // تأخير بسيط لراحة الزائر وتأكيد هوية العلامة التجارية
    });


    // 2. حركة شريط تقدم القراءة العلوي (Scroll Progress Bar)
    window.addEventListener('scroll', () => {
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / docHeight) * 100;
        document.getElementById('scroll-bar').style.width = scrolled + '%';
    });


    // 3. تأثير الكتابة التلقائية (Dynamic Auto-Typing Effect)
    const strings = [
        "مسوق رقمي متكامل (Digital Marketer)",
        "خبير إعلانات ممولة (PPC Specialist)",
        "خبير محركات البحث (SEO Master)",
        "صانع محتوى إبداعي (Content Creator)"
    ];
    let stringIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const dynamicType = document.getElementById('dynamic-type');

    function typingEffect() {
        const currentString = strings[stringIndex];
        if (deleting) {
            dynamicType.textContent = currentString.substring(0, charIndex - 1);
            charIndex--;
        } else {
            dynamicType.textContent = currentString.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = deleting ? 30 : 60;

        if (!deleting && charIndex === currentString.length) {
            speed = 2000; // وقت الانتظار عند اكتمال الجملة
            deleting = true;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            stringIndex = (stringIndex + 1) % strings.length;
            speed = 400;
        }

        setTimeout(typingEffect, speed);
    }
    typingEffect();


    // 4. تفعيل القائمة المنزلقة على الهواتف (Responsive Menu Toggle)
    const mobileMenu = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');

    mobileMenu.addEventListener('click', () => {
        navList.classList.toggle('active');
        mobileMenu.classList.toggle('is-active');
        
        // تحريك أشرطة الهامبرغر
        const bars = mobileMenu.querySelectorAll('.bar');
        if(mobileMenu.classList.contains('is-active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // إغلاق القائمة عند الضغط على أي رابط لتسهيل الانتقال
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            mobileMenu.classList.remove('is-active');
            const bars = mobileMenu.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });


    // 5. حركة الظهور التفاعلي عند التمرير (Intersection Observer Scroll Reveal)
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => observer.observe(el));


    // 6. تتبع القسم الحالي لتغيير الرابط النشط في الـ Header
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 180)) {
                currentSection = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSection) {
                link.classList.add('active');
            }
        });
    });

});