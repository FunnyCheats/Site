// Прелоадер
document.addEventListener('DOMContentLoaded', function() {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('mainContent');
    const progressBar = document.getElementById('progressBar');
    const preloaderStatus = document.getElementById('preloaderStatus');
    const randomTip = document.getElementById('randomTip');
    
    // Создаем анимированные частицы на фоне
    createParticles();
    
    // Статусы загрузки
    const statuses = [
        'Загрузка читов...',
        'Подключение к серверу...',
        'Проверка файлов...',
        'Обновление базы...',
        'Почти готово...'
    ];
    
    // Подсказки
    const tips = [
        '🔥 MemeZida - лучший чит на Rust',
        '💉 XenoNewUI - красивый инжектор',
        '⚡ ExLoader - более 20 игр',
        '🎯 Skeet - легенда CS:GO',
        '⛏️ NewLauncher - куча читов для Minecraft',
        '🎮 RobloxInjector - твой собственный инжектор'
    ];
    
    // Ссылки на скачивание
    window.downloadLinks = {
        'MemeZida': 'https://github.com/FunnyCheats/Cheats/raw/refs/heads/main/nemezida.rar',
        'RobloxInjector': 'https://github.com/FunnyCheats/Cheats/raw/refs/heads/main/RobloxInjector.rar',
        'Skeet': 'https://github.com/FunnyCheats/Cheats/raw/refs/heads/main/skeet.rar',
        'Nymphis Beta': 'https://github.com/FunnyCheats/Cheats/raw/refs/heads/main/NymphisBeta.rar',
        'NewLauncher': 'https://s906sas.storage.yandex.net/rdisk/3301d589ba4f83ac3e8233763672671578509b1acc7195282544f00f28b77ecd/69b87fa2/dtX8J_IsHmcVl-QjAygPOHNZsFPmr6l6Xl3WicmS_Sby15-dV-pJmH6jnbPkJdSuISNudFnGFWSAN0MOcGr9_Q==?uid=0&filename=NewLauncher-1.8.1-windows.rar&disposition=attachment&hash=/IDuZ/DBfmgkNTDnsoSUVxM7D8y/SJocv%2BU6WuSSnhtFjGxBu3PKNzE5le83QdXWq/J6bpmRyOJonT3VoXnDag%3D%3D&limit=0&content_type=application%2Fx-rar&owner_uid=2294018855&fsize=99332926&hid=1002ef4e1f6a1b941a317e397c3f4c8c&media_type=compressed&tknv=v3&ts=64d2b7985ac80&s=1707a51a80e4977f1f553b95030f915d32f412e776a15124b00eda5aad7f35fe&pb=U2FsdGVkX1-X76YG8uzEvvLFY8pEk95T5PDZ1vYxQz2DjoK4MQ-ZvxaMuKfhG4y1egVSmn8HB6S_eCTw3JG7sHmQg4dzSN8mincSWE1qLWY',
        'NixWareCrack': 'https://github.com/FunnyCheats/Cheats/raw/refs/heads/main/NixwareCrack.rar',
        'setup_modest_hack': 'https://github.com/FunnyCheats/Cheats/raw/refs/heads/main/setup_modest_hack.rar',
        'XenoNewUI': 'https://s08nrg.storage.yandex.net/rdisk/b666b065d4c1d7855b4429b6e8c9265e4f552301eefe5cbd4f992944d48db7dc/69b88005/dtX8J_IsHmcVl-QjAygPOKo3Qu5K_8JevOFRr1lR2Igd8SpeosNNAMoyiUfnWJRsI197SvuuhvXJ7NtL20Zmpg==?uid=0&filename=Xeno-v1.3.25b3.rar&disposition=attachment&hash=MIByY2bMAii35/OJrxQ7fFXQSk2qNVep4XjLv1/K/LIl%2BEBmmAb2x4jLgMQClCvJq/J6bpmRyOJonT3VoXnDag%3D%3D&limit=0&content_type=application%2Fx-rar&owner_uid=2294018855&fsize=88183992&hid=f836c762e601eba99e2c7433b83c19bf&media_type=compressed&tknv=v3&ts=64d2b7f6c4b40&s=9ee464075775f08279a411b24bed7067c9d3281e4f534e6a3924972ee91fad57&pb=U2FsdGVkX1-lyaW2uysoE4y0d46Wz4mXGG1bm8TV62RCJeZWxK3Q2qZWdWIYdVhnvNJdhWdQT_uZsZiXyyXcK2vySz-nIJ-gamAwvjt9eCA',
        'Xeno-v1.3.25b': 'https://github.com/FunnyCheats/Cheats/raw/refs/heads/main/Xeno-v1.3.25b.rar',
        'ExLoader': 'https://s1214sas.storage.yandex.net/rdisk/8bff1575e598556aaec9c50e8bb861ca272ae5a5c4196ecf1ed346fa85b08229/69b87fbe/dtX8J_IsHmcVl-QjAygPOF5C8ZAnjVjqsOdWXTsSN-D_NHg1xLF05U3ayr1q8VdJN1OVZDBMES3Md-dZbnDDnA==?uid=0&filename=ExLoader.rar&disposition=attachment&hash=O5mI9hyksKC2v9Q4L%2B9DdDpA%2BCfefb8QTbXH9MrYGYbi2UYpkZiXSt%2BLwCWDB9y7q/J6bpmRyOJonT3VoXnDag%3D%3D&limit=0&content_type=application%2Fx-rar&owner_uid=2294018855&fsize=23532444&hid=63061d178146d043e1028671f7943090&media_type=compressed&tknv=v3&ts=64d2b7b30eb80&s=f89dd1793218fcce40ffb19ef43d5e9d53e89ce7f4415878cadc3b8afa6042a2&pb=U2FsdGVkX1_9USQXoedsrOeMGvIe5hMbx019r3vWOCKRKA331Ir9OI08VCIIpnfjcY2-ax1tKbCfQKFvNcmdnf_nkgl9EfPaQ8IiVY9rmxs'
    };
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            setTimeout(() => {
                preloader.classList.add('hidden');
                mainContent.classList.add('visible');
            }, 500);
        }
        
        progressBar.style.width = progress + '%';
        
        // Меняем статус
        if (progress < 30) {
            preloaderStatus.textContent = statuses[0];
        } else if (progress < 50) {
            preloaderStatus.textContent = statuses[1];
        } else if (progress < 70) {
            preloaderStatus.textContent = statuses[2];
        } else if (progress < 90) {
            preloaderStatus.textContent = statuses[3];
        } else {
            preloaderStatus.textContent = statuses[4];
        }
        
        // Случайная подсказка
        if (Math.random() > 0.7) {
            randomTip.textContent = tips[Math.floor(Math.random() * tips.length)];
        }
    }, 200);
    
    // Мобильное меню
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Подсветка активного пункта меню
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNav() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNav);
    
    // Функция скачивания
    function handleDownload(cheatName) {
        return function(e) {
            e.preventDefault();
            const link = window.downloadLinks[cheatName];
            if (link) {
                window.location.href = link;
            } else {
                alert('Ссылка временно недоступна');
            }
        };
    }
    
    // Назначаем обработчики на кнопки скачивания
    document.querySelectorAll('.cheat-download').forEach(btn => {
        const card = btn.closest('.cheat-card');
        if (card) {
            const title = card.querySelector('.cheat-title')?.textContent;
            if (title && window.downloadLinks[title]) {
                btn.addEventListener('click', handleDownload(title));
            }
        }
    });
    
    document.querySelectorAll('.table-download').forEach(btn => {
        const row = btn.closest('.table-row');
        if (row) {
            const title = row.querySelector('strong')?.textContent;
            if (title && window.downloadLinks[title]) {
                btn.addEventListener('click', handleDownload(title));
            }
        }
    });
    
    // Плавный скролл для якорей
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Функция создания частиц на фоне
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 200 + 50;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = Math.random() * 10 + 15 + 's';
        
        particlesContainer.appendChild(particle);
    }
}