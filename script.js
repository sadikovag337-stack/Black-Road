(function () {
    'use strict';

    /* ================= Config ================= */
    const DEFAULT_LANG = 'ru';
    const PRICE_PER_M2 = 10;           // $ за м² за одну подуслугу
    const API_URL = '/api/send-telegram';

    /* ================= Translations ================= */
    const translations = {
        ru: {
            title: 'Black Road — дорожное строительство в Ташкенте',
            a11y: { skip: 'Перейти к содержимому' },
            nav: { home: 'Главная', services: 'Услуги', about: 'О нас', contact: 'Контакты' },
            hero: {
                eyebrow: 'Дорожные решения от профи',
                title1: 'Строим дороги,', title2: 'которые служат годами',
                subtitle: 'Профессиональные решения по устройству, ремонту и благоустройству дорог для бизнеса, города и частных объектов.',
                ctaPrimary: 'Рассчитать стоимость', ctaSecondary: 'Связаться с нами'
            },
            stats: {
                experience: 'лет опыта в дорожном строительстве',
                projects: 'успешно реализованных проектов',
                quality: 'соблюдение сроков и качества'
            },
            services: {
                kicker: 'Что мы делаем', title: 'Наши услуги', detail: 'Рассчитать',
                subtitle: 'Комплексное дорожное строительство и обслуживание с вниманием к качеству, срокам и безопасности.',
                items: {
                    marking: { title: 'Дорожно-разметочные работы', desc: 'Профессиональная разметка дорог и автомобильных полос с использованием качественных материалов.' },
                    coating: { title: 'Защитные асфальто-бетонные покрытия', desc: 'Качественные защитные покрытия для автомобильных дорог и территорий.' },
                    landscaping: { title: 'Благоустройство территорий', desc: 'Профессиональное благоустройство придомовых и коммерческих территорий с аккуратной отделкой.' }
                }
            },
            sub: {
                marking: ['Разметка термопластиком', 'Вертикальная разметка', 'Нанесение знаков'],
                coating: ['Грунтовка', 'Нанесение покрытия', 'Укрепление основания'],
                landscaping: ['Укладка покрытия', 'Озеленение', 'Установка бордюров']
            },
            projects: {
                kicker: 'Портфолио', title: 'Реализованные проекты',
                subtitle: 'Наши решения уже работают на объектах разного масштаба: дороги, стоянки и подъездные пути.',
                items: {
                    city: { label: 'Городская трасса', title: 'Ремонт 12 км автомагистрали', desc: 'Реконструкция дорожного покрытия с бордюрами, разметкой и новым асфальтом.' },
                    warehouse: { label: 'Коммерческий парк', title: 'Асфальтировка территории склада', desc: 'Надёжное покрытие для интенсивного движения грузовой техники и клиентов.' },
                    residential: { label: 'Жилой квартал', title: 'Благоустройство подъездных путей', desc: 'Укладка асфальта, озеленение и удобные пешеходные дорожки для жителей.' }
                }
            },
            about: {
                kicker: 'Кто мы', title: 'О компании',
                subtitle: 'Надёжный подрядчик в сфере дорожного строительства с опытом работы на коммерческих и государственных объектах.',
                text1: 'Общество с ограниченной ответственностью «MARKUP-MASTER» выражает Вам своё почтение и предлагает взаимовыгодное сотрудничество в сфере устройства дорог, асфальтирования и благоустройства.',
                text2: 'Мы применяем современное профессиональное оборудование, качественные расходные материалы и передовые технологии обработки поверхностей. Это позволяет гарантировать высокое качество работ и длительный срок службы покрытий.'
            },
            why: {
                kicker: 'Преимущества', title: 'Почему выбирают нас',
                subtitle: 'Опыт, ответственность и аккуратность в каждом проекте делают нас надёжным партнёром.',
                items: {
                    quality: { title: 'Гарантия качества', desc: 'Каждый этап работ контролируется и выполняется в соответствии со стандартами.' },
                    deadline: { title: 'Соблюдение сроков', desc: 'Мы ценим ваше время и выполняем работу в оговорённые сроки.' },
                    price: { title: 'Прозрачная цена', desc: 'Открытая смета и честные условия без скрытых доплат.' }
                }
            },
            calculator: {
                kicker: 'Предварительный расчёт', title: 'Рассчитайте стоимость работ',
                subtitle: 'Выберите услугу, укажите площадь и параметры объекта — расчёт добавится к вашей заявке.',
                serviceLabel: 'Услуга', servicePlaceholder: 'Выберите услугу', areaLabel: 'Площадь работ (м²)',
                objectLabel: 'Тип объекта', conditionLabel: 'Состояние основания', tasksLabel: 'Виды работ',
                chooseService: 'Сначала выберите услугу', estimateLabel: 'Предварительная стоимость',
                rateNote: 'Ориентир: $10 за м² за каждый выбранный вид работ. Итоговая смета зависит от осмотра объекта, материалов и подготовки основания.',
                addToRequest: 'Добавить расчёт к заявке',
                objects: { road: 'Дорога', parking: 'Парковка', territory: 'Территория объекта' },
                conditions: { ready: 'Готово к работам', repair: 'Нужен локальный ремонт', assessment: 'Нужна оценка специалиста' },
                message: { object: 'Тип объекта', condition: 'Состояние основания', area: 'Площадь', estimate: 'Предварительная стоимость' }
            },
            contact: {
                kicker: 'Контакты', title: 'Связаться с нами',
                subtitle: 'Оставьте заявку и получите расчёт стоимости с рекомендациями по срокам и материалам.',
                phoneLabel: 'Телефон', cityLabel: 'Город', city: 'Ташкент, Узбекистан'
            },
            form: {
                nameLabel: 'Ваше имя', namePh: 'Фамилия, Имя', contactLabel: 'Телефон или email', phoneLabel: 'Телефон',
                messageLabel: 'Описание задачи', messagePh: 'Кратко опишите свой проект', submit: 'Отправить заявку',
                errName: 'Введите имя', errContact: 'Укажите корректный телефон или email'
            },
            footer: { copyright: '© 2026 Black Road. Все права защищены.' },
            modal: {
                subtitle: 'Выберите подуслуги и введите площадь', areaLabel: 'Площадь (м²)',
                unitPrice: 'Цена: <strong>$10</strong> за м² за подуслугу', selectedLabel: 'Выбрано подуслуг:',
                cancel: 'Отмена', send: 'Отправить заявку', close: 'Закрыть',
                successTitle: 'Заявка отправлена!', successText: 'Скоро мы свяжемся с вами.'
            },
            toast: {
                selectSub: 'Выберите хотя бы одну подуслугу', area: 'Укажите площадь больше 0',
                sent: 'Заявка отправлена. Спасибо!', error: 'Не удалось отправить. Попробуйте ещё раз или позвоните нам.',
                fixFields: 'Проверьте выделенные поля'
            }
        },

        en: {
            title: 'Black Road — road construction in Tashkent',
            a11y: { skip: 'Skip to content' },
            nav: { home: 'Home', services: 'Services', about: 'About', contact: 'Contacts' },
            hero: {
                eyebrow: 'Road solutions from pros',
                title1: 'We build roads', title2: 'that last for years',
                subtitle: 'Professional road construction, repair and landscaping solutions for business, city and private sites.',
                ctaPrimary: 'Get a quote', ctaSecondary: 'Contact us'
            },
            stats: {
                experience: 'years of experience in road construction',
                projects: 'successfully completed projects',
                quality: 'deadline and quality compliance'
            },
            services: {
                kicker: 'What we do', title: 'Our services', detail: 'Calculate',
                subtitle: 'Comprehensive road construction and maintenance with attention to quality, deadlines and safety.',
                items: {
                    marking: { title: 'Road marking works', desc: 'Professional road and traffic lane marking using high-quality materials.' },
                    coating: { title: 'Protective asphalt-concrete coatings', desc: 'High-quality protective coatings for roads and territories.' },
                    landscaping: { title: 'Landscaping of territories', desc: 'Professional landscaping of residential and commercial areas with neat finishing.' }
                }
            },
            sub: {
                marking: ['Thermoplastic marking', 'Vertical marking', 'Road sign installation'],
                coating: ['Priming', 'Coating application', 'Base reinforcement'],
                landscaping: ['Surface paving', 'Greening', 'Curb installation']
            },
            projects: {
                kicker: 'Portfolio', title: 'Completed projects',
                subtitle: 'Our solutions already work on sites of various scales: roads, parking lots and driveways.',
                items: {
                    city: { label: 'City highway', title: 'Repair of a 12 km highway', desc: 'Road surface reconstruction with curbs, marking and new asphalt.' },
                    warehouse: { label: 'Commercial park', title: 'Asphalt paving of a warehouse yard', desc: 'Reliable surface for heavy truck traffic and customers.' },
                    residential: { label: 'Residential quarter', title: 'Driveway improvement', desc: 'Asphalt paving, landscaping and convenient pedestrian paths for residents.' }
                }
            },
            about: {
                kicker: 'Who we are', title: 'About company',
                subtitle: 'A reliable road construction contractor with experience on commercial and government projects.',
                text1: 'LLC «MARKUP-MASTER» expresses its respect to you and offers mutually beneficial cooperation in road construction, asphalt paving and landscaping.',
                text2: 'We use modern professional equipment, quality consumables and advanced surface treatment technologies. This lets us guarantee high-quality work and a long service life of coatings.'
            },
            why: {
                kicker: 'Advantages', title: 'Why choose us',
                subtitle: 'Experience, responsibility and accuracy in every project make us a reliable partner.',
                items: {
                    quality: { title: 'Quality guarantee', desc: 'Every stage of work is controlled and carried out in accordance with standards.' },
                    deadline: { title: 'On-time delivery', desc: 'We value your time and complete work within the agreed timeframes.' },
                    price: { title: 'Transparent pricing', desc: 'Open estimate and honest terms without hidden charges.' }
                }
            },
            calculator: {
                kicker: 'Preliminary estimate', title: 'Estimate your project',
                subtitle: 'Choose a service, enter the area and site details — the estimate will be added to your request.',
                serviceLabel: 'Service', servicePlaceholder: 'Select a service', areaLabel: 'Work area (m²)',
                objectLabel: 'Site type', conditionLabel: 'Base condition', tasksLabel: 'Work types',
                chooseService: 'Select a service first', estimateLabel: 'Preliminary estimate',
                rateNote: 'Guide price: $10 per m² for each selected work type. The final estimate depends on site inspection, materials and base preparation.',
                addToRequest: 'Add estimate to request',
                objects: { road: 'Road', parking: 'Parking lot', territory: 'Site grounds' },
                conditions: { ready: 'Ready for work', repair: 'Minor repairs needed', assessment: 'Professional assessment needed' },
                message: { object: 'Site type', condition: 'Base condition', area: 'Area', estimate: 'Preliminary estimate' }
            },
            contact: {
                kicker: 'Contacts', title: 'Contact us',
                subtitle: 'Leave a request and get a cost estimate with recommendations on timing and materials.',
                phoneLabel: 'Phone', cityLabel: 'City', city: 'Tashkent, Uzbekistan'
            },
            form: {
                nameLabel: 'Your name', namePh: 'Full name', contactLabel: 'Phone or email', phoneLabel: 'Phone',
                messageLabel: 'Task description', messagePh: 'Briefly describe your project', submit: 'Submit request',
                errName: 'Enter your name', errContact: 'Enter a valid phone or email'
            },
            footer: { copyright: '© 2026 Black Road. All rights reserved.' },
            modal: {
                subtitle: 'Select subservices and enter the area', areaLabel: 'Area (m²)',
                unitPrice: 'Price: <strong>$10</strong> per m² per subservice', selectedLabel: 'Subservices selected:',
                cancel: 'Cancel', send: 'Send request', close: 'Close',
                successTitle: 'Request sent!', successText: 'We will contact you soon.'
            },
            toast: {
                selectSub: 'Select at least one subservice', area: 'Enter an area greater than 0',
                sent: 'Request sent. Thank you!', error: 'Could not send. Please try again or call us.',
                fixFields: 'Please check the highlighted fields'
            }
        },

        uz: {
            title: 'Black Road — Toshkentda yo‘l qurilishi',
            a11y: { skip: 'Asosiy mazmunga o‘tish' },
            nav: { home: 'Bosh sahifa', services: 'Xizmatlar', about: 'Biz haqimizda', contact: 'Kontaktlar' },
            hero: {
                eyebrow: 'Professionallardan yo‘l yechimlari',
                title1: 'Yillar davomida xizmat', title2: 'qiladigan yo‘llar quramiz',
                subtitle: 'Biznes, shahar va xususiy obyektlar uchun yo‘llarni qurish, ta’mirlash va obodonlashtirish bo‘yicha professional yechimlar.',
                ctaPrimary: 'Narxni hisoblash', ctaSecondary: 'Biz bilan bog‘lanish'
            },
            stats: {
                experience: 'yillik yo‘l qurilishi tajribasi',
                projects: 'muvaffaqiyatli bajarilgan loyiha',
                quality: 'muddat va sifatga rioya'
            },
            services: {
                kicker: 'Nima qilamiz', title: 'Bizning xizmatlar', detail: 'Hisoblash',
                subtitle: 'Sifat, muddat va xavfsizlikka e’tibor bilan kompleks yo‘l qurilishi va xizmat ko‘rsatish.',
                items: {
                    marking: { title: 'Yo‘l chiziqlarini chizish ishlari', desc: 'Sifatli materiallar yordamida yo‘llar va harakat polosalarini professional chizish.' },
                    coating: { title: 'Himoya asfalt-beton qoplamalar', desc: 'Avtomobil yo‘llari va hududlar uchun sifatli himoya qoplamalari.' },
                    landscaping: { title: 'Hududlarni obodonlashtirish', desc: 'Uy-joy va tijorat hududlarini ozoda pardozlash bilan professional obodonlashtirish.' }
                }
            },
            sub: {
                marking: ['Termoplastik chiziqlar', 'Vertikal chiziqlar', 'Belgilarni o‘rnatish'],
                coating: ['Gruntovka', 'Qoplama surtish', 'Asosni mustahkamlash'],
                landscaping: ['Qoplama yotqizish', 'Ko‘kalamzorlashtirish', 'Bordyur o‘rnatish']
            },
            projects: {
                kicker: 'Portfolio', title: 'Amalga oshirilgan loyihalar',
                subtitle: 'Yechimlarimiz turli miqyosdagi obyektlarda ishlamoqda: yo‘llar, avtoturargohlar va kirish yo‘llari.',
                items: {
                    city: { label: 'Shahar magistrali', title: '12 km avtomagistralni ta’mirlash', desc: 'Bordyur, chiziqlar va yangi asfalt bilan yo‘l qoplamasini qayta qurish.' },
                    warehouse: { label: 'Tijorat parki', title: 'Ombor hududini asfaltlash', desc: 'Yuk texnikasi va mijozlarning faol harakati uchun ishonchli qoplama.' },
                    residential: { label: 'Turar-joy kvartali', title: 'Kirish yo‘llarini obodonlashtirish', desc: 'Asfalt yotqizish, ko‘kalamzorlashtirish va aholi uchun qulay piyoda yo‘laklari.' }
                }
            },
            about: {
                kicker: 'Biz kimmiz', title: 'Kompaniya haqida',
                subtitle: 'Tijorat va davlat obyektlarida tajribaga ega yo‘l qurilishi sohasidagi ishonchli pudratchi.',
                text1: '«MARKUP-MASTER» MChJ sizga hurmat bilan murojaat qiladi va yo‘l qurish, asfaltlash hamda obodonlashtirish sohasida o‘zaro manfaatli hamkorlikni taklif etadi.',
                text2: 'Biz zamonaviy professional uskunalar, sifatli sarf materiallari va ilg‘or sirtga ishlov berish texnologiyalaridan foydalanamiz. Bu ishlarning yuqori sifatini va qoplamalarning uzoq xizmat muddatini kafolatlaydi.'
            },
            why: {
                kicker: 'Afzalliklar', title: 'Nega bizni tanlashadi',
                subtitle: 'Har bir loyihadagi tajriba, mas’uliyat va puxtalik bizni ishonchli hamkorga aylantiradi.',
                items: {
                    quality: { title: 'Sifat kafolati', desc: 'Ishning har bir bosqichi nazorat qilinadi va standartlarga muvofiq bajariladi.' },
                    deadline: { title: 'Muddatga rioya', desc: 'Vaqtingizni qadrlaymiz va ishlarni kelishilgan muddatda bajaramiz.' },
                    price: { title: 'Shaffof narx', desc: 'Ochiq smeta va yashirin to‘lovlarsiz halol shartlar.' }
                }
            },
            calculator: {
                kicker: 'Dastlabki hisob-kitob', title: 'Ishlar narxini hisoblang',
                subtitle: 'Xizmatni tanlang, maydon va obyekt ma’lumotlarini kiriting — hisob arizangizga qo‘shiladi.',
                serviceLabel: 'Xizmat', servicePlaceholder: 'Xizmatni tanlang', areaLabel: 'Ish maydoni (m²)',
                objectLabel: 'Obyekt turi', conditionLabel: 'Asos holati', tasksLabel: 'Ish turlari',
                chooseService: 'Avval xizmatni tanlang', estimateLabel: 'Dastlabki narx',
                rateNote: 'Taxminiy narx: tanlangan har bir ish turi uchun 1 m² ga $10. Yakuniy smeta obyekt ko‘rigi, materiallar va asosni tayyorlashga bog‘liq.',
                addToRequest: 'Hisob-kitobni arizaga qo‘shish',
                objects: { road: 'Yo‘l', parking: 'Avtoturargoh', territory: 'Obyekt hududi' },
                conditions: { ready: 'Ishga tayyor', repair: 'Mahalliy ta’mir kerak', assessment: 'Mutaxassis bahosi kerak' },
                message: { object: 'Obyekt turi', condition: 'Asos holati', area: 'Maydon', estimate: 'Dastlabki narx' }
            },
            contact: {
                kicker: 'Kontaktlar', title: 'Biz bilan bog‘laning',
                subtitle: 'Ariza qoldiring va muddat hamda materiallar bo‘yicha tavsiyalar bilan narx hisobini oling.',
                phoneLabel: 'Telefon', cityLabel: 'Shahar', city: 'Toshkent, O‘zbekiston'
            },
            form: {
                nameLabel: 'Ismingiz', namePh: 'Familiya, Ism', contactLabel: 'Telefon yoki email', phoneLabel: 'Telefon',
                messageLabel: 'Vazifa tavsifi', messagePh: 'Loyihangizni qisqacha tasvirlang', submit: 'Ariza yuborish',
                errName: 'Ismingizni kiriting', errContact: 'To‘g‘ri telefon yoki email kiriting'
            },
            footer: { copyright: '© 2026 Black Road. Barcha huquqlar himoyalangan.' },
            modal: {
                subtitle: 'Qo‘shimcha xizmatlarni tanlang va maydonni kiriting', areaLabel: 'Maydon (m²)',
                unitPrice: 'Narx: <strong>$10</strong> 1 m² uchun, har bir xizmatga', selectedLabel: 'Tanlangan xizmatlar:',
                cancel: 'Bekor qilish', send: 'Ariza yuborish', close: 'Yopish',
                successTitle: 'Ariza yuborildi!', successText: 'Tez orada siz bilan bog‘lanamiz.'
            },
            toast: {
                selectSub: 'Kamida bitta xizmatni tanlang', area: '0 dan katta maydonni kiriting',
                sent: 'Ariza yuborildi. Rahmat!', error: 'Yuborib bo‘lmadi. Qayta urinib ko‘ring yoki qo‘ng‘iroq qiling.',
                fixFields: 'Belgilangan maydonlarni tekshiring'
            }
        }
    };

    /* ================= Helpers ================= */
    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const root = document.documentElement;
    const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
    const safeLS = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
    };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lang = DEFAULT_LANG;
    const dict = (l) => translations[l || lang] || translations[DEFAULT_LANG];
    const t = (path) => get(dict(), path) ?? get(translations[DEFAULT_LANG], path) ?? path;

    /* ================= Toast ================= */
    function toast(msg, type) {
        const box = $('#toasts');
        const el = document.createElement('div');
        el.className = 'toast' + (type ? ' ' + type : '');
        el.textContent = msg;
        box.appendChild(el);
        setTimeout(() => {
            el.classList.add('out');
            setTimeout(() => el.remove(), 380);
        }, 4200);
    }

    /* ================= Theme ================= */
    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        const meta = $('meta[name="theme-color"]');
        if (meta) meta.content = theme === 'dark' ? '#0b0c0f' : '#f3f1ec';
        safeLS.set('theme', theme);
    }
    $('#themeToggle').addEventListener('click', () => {
        applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });

    /* ================= i18n ================= */
    function applyTranslations(l) {
        lang = translations[l] ? l : DEFAULT_LANG;
        root.lang = lang;
        document.title = t('title');
        $$('[data-i18n]').forEach((el) => {
            const v = t(el.dataset.i18n);
            if (typeof v === 'string') el.textContent = v;
        });
        $$('[data-i18n-ph]').forEach((el) => {
            const v = t(el.dataset.i18nPh);
            if (typeof v === 'string') el.placeholder = v;
        });
        $$('[data-service]').forEach((card) => {
            card.querySelector('h3').textContent = t('services.items.' + card.dataset.service + '.title');
        });
        $('#unitInfo').innerHTML = t('modal.unitPrice');
        $('#langSelect').value = lang;
        safeLS.set('lang', lang);
        if (currentService) renderSubservices(currentService);
        if (calculatorService.value) renderCalculatorTasks();
        setCountersFinal();
    }
    $('#langSelect').addEventListener('change', (e) => applyTranslations(e.target.value));

    /* ================= Header, progress, scrollspy ================= */
    const header = $('#header');
    const progress = $('#scrollProgress');
    const toTop = $('#toTop');

    function onScroll() {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        header.classList.toggle('scrolled', y > 10);
        progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
        toTop.classList.toggle('show', y > 700);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

    const navLinks = $$('.menu a');
    if ('IntersectionObserver' in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return;
                navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        $$('section[data-nav]').forEach((s) => spy.observe(s));
    }

    /* Mobile menu */
    const burger = $('#burger');
    const menu = $('#menu');
    function setMenu(open) {
        menu.classList.toggle('open', open);
        burger.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
    }
    burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    navLinks.forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', (e) => {
        if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) setMenu(false);
    });

    /* ================= Reveal + counters ================= */
    function setCountersFinal() {
        $$('[data-count]').forEach((el) => { if (el.dataset.done) el.textContent = el.dataset.count; });
    }
    function runCounter(el) {
        const target = parseInt(el.dataset.count, 10);
        if (reduceMotion || el.dataset.done) { el.textContent = target; el.dataset.done = '1'; return; }
        const dur = 1400;
        const t0 = performance.now();
        (function tick(now) {
            const p = Math.min((now - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(tick); else el.dataset.done = '1';
        })(t0);
    }
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return;
                en.target.classList.add('in');
                $$('[data-count]', en.target).forEach(runCounter);
                io.unobserve(en.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        $$('.reveal').forEach((el) => io.observe(el));
    } else {
        $$('.reveal').forEach((el) => el.classList.add('in'));
        $$('[data-count]').forEach(runCounter);
    }

    /* Подсветка карточек за курсором */
    $$('.service').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
    });

    /* ================= Validation ================= */
    function validContact(v) {
        v = v.trim();
        if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return true;
        const digits = v.replace(/\D/g, '');
        return /^[\d\s()+\-.]+$/.test(v) && digits.length >= 7 && digits.length <= 15;
    }
    function setInvalid(input, bad) {
        const f = input.closest('.field');
        if (!f) return;
        f.classList.remove('invalid');
        if (bad) { void f.offsetWidth; f.classList.add('invalid'); }
    }
    document.addEventListener('input', (e) => {
        const f = e.target.closest && e.target.closest('.field.invalid');
        if (f) f.classList.remove('invalid');
    });

    /* ================= Sending ================= */
    async function send(payload) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                signal: ctrl.signal
            });
            let data = {};
            try { data = await res.json(); } catch (e) { /* not json */ }
            return { ok: res.ok && data.ok !== false, error: data.error };
        } catch (e) {
            return { ok: false, error: e.name === 'AbortError' ? 'timeout' : e.message };
        } finally {
            clearTimeout(timer);
        }
    }
    function setLoading(btn, on) {
        btn.classList.toggle('loading', on);
        btn.disabled = on;
    }

    /* ================= Contact form ================= */
    const contactForm = $('#contactForm');
    const calculatorService = $('#calculatorService');
    const calculatorArea = $('#calculatorArea');
    const calculatorTasks = $('#calculatorTasks');
    const calculatorTotal = $('#calculatorTotal');
    const addCalculation = $('#addCalculation');

    function renderCalculatorTasks(preserveSelection) {
        const key = calculatorService.value;
        const selected = preserveSelection === false
            ? new Set()
            : new Set($$('input:checked', calculatorTasks).map((input) => input.dataset.idx));
        calculatorTasks.innerHTML = '';
        if (!key) {
            const empty = document.createElement('p');
            empty.className = 'muted';
            empty.textContent = t('calculator.chooseService');
            calculatorTasks.appendChild(empty);
            updateCalculator();
            return;
        }

        (t('sub.' + key) || []).forEach((name, idx) => {
            const label = document.createElement('label');
            label.className = 'subservice-item';
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.dataset.idx = String(idx);
            input.checked = selected.has(String(idx));
            input.addEventListener('change', updateCalculator);
            const span = document.createElement('span');
            span.textContent = name;
            label.append(input, span);
            calculatorTasks.appendChild(label);
        });
        updateCalculator();
    }

    function updateCalculator() {
        const area = Number(calculatorArea.value);
        const count = $$('input:checked', calculatorTasks).length;
        const validArea = Number.isFinite(area) && area > 0 && area <= 1000000;
        const total = validArea ? area * PRICE_PER_M2 * count : 0;
        calculatorTotal.textContent = '$' + total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        addCalculation.disabled = !calculatorService.value || !count || !validArea;
    }

    calculatorService.addEventListener('change', () => renderCalculatorTasks(false));
    calculatorArea.addEventListener('input', updateCalculator);
    updateCalculator();

    addCalculation.addEventListener('click', () => {
        const key = calculatorService.value;
        const area = Number(calculatorArea.value);
        const indexes = $$('input:checked', calculatorTasks).map((input) => Number(input.dataset.idx));
        if (!key || !indexes.length || !Number.isFinite(area) || area <= 0 || area > 1000000) return;

        const localizedTasks = (t('sub.' + key) || []).filter((_, idx) => indexes.includes(idx));
        const ruTasks = translations.ru.sub[key].filter((_, idx) => indexes.includes(idx));
        const total = area * PRICE_PER_M2 * indexes.length;
        const objectType = $('#calculatorObject').value;
        const condition = $('#calculatorCondition').value;
        const summary = [
            `${t('services.items.' + key + '.title')}: ${localizedTasks.join(', ')}`,
            `${t('calculator.message.object')}: ${t('calculator.objects.' + objectType)}`,
            `${t('calculator.message.condition')}: ${t('calculator.conditions.' + condition)}`,
            `${t('calculator.message.area')}: ${area} м²`,
            `${t('calculator.message.estimate')}: $${total.toFixed(2)}`
        ].join('\n');
        const message = contactForm.elements.message;
        const previousSummary = message.dataset.calculatorSummary || '';
        const existingMessage = previousSummary && message.value.endsWith(previousSummary)
            ? message.value.slice(0, -previousSummary.length).trimEnd()
            : message.value.trim();
        message.value = [existingMessage, summary].filter(Boolean).join('\n\n');
        message.dataset.calculatorSummary = summary;
        contactForm.elements.service.value = translations.ru.services.items[key].title;
        contactForm.elements.subservices.value = ruTasks.join(', ');
        contactForm.elements.area.value = String(area);
        contactForm.elements.total.value = '$' + total.toFixed(2);
        contactForm.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        setTimeout(() => contactForm.elements.name.focus({ preventScroll: true }), reduceMotion ? 0 : 450);
    });

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(contactForm);
        if (fd.get('website')) return; // honeypot
        const name = String(fd.get('name') || '').trim();
        const contact = String(fd.get('contact') || '').trim();
        const nameInput = contactForm.elements.name;
        const contactInput = contactForm.elements.contact;
        const badName = name.length < 2;
        const badContact = !validContact(contact);
        setInvalid(nameInput, badName);
        setInvalid(contactInput, badContact);
        if (badName || badContact) { toast(t('toast.fixFields'), 'err'); return; }

        const btn = $('button[type="submit"]', contactForm);
        setLoading(btn, true);
        const r = await send({
            name, contact,
            message: String(fd.get('message') || '').trim(),
            service: String(fd.get('service') || 'Общая заявка'),
            subservices: String(fd.get('subservices') || ''),
            area: String(fd.get('area') || ''),
            total: String(fd.get('total') || '')
        });
        setLoading(btn, false);
        if (r.ok) { toast(t('toast.sent'), 'ok'); contactForm.reset(); }
        else { console.error('Send failed:', r.error); toast(t('toast.error'), 'err'); }
    });

    /* ================= Service modal ================= */
    const modal = $('#serviceModal');
    const modalTitle = $('#modalTitle');
    const list = $('#subservicesList');
    const inputArea = $('#inputArea');
    const qName = $('#qName');
    const qContact = $('#qContact');
    const formView = $('#modalForm');
    const okView = $('#modalSuccess');
    let currentService = null;
    let lastFocus = null;

    function renderSubservices(key) {
        const checked = new Set($$('input:checked', list).map((i) => i.dataset.idx));
        list.innerHTML = '';
        (t('sub.' + key) || []).forEach((name, idx) => {
            const label = document.createElement('label');
            label.className = 'subservice-item';
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.dataset.idx = String(idx);
            input.checked = checked.has(String(idx));
            input.addEventListener('change', updateCalc);
            const span = document.createElement('span');
            span.textContent = name;
            label.append(input, span);
            list.appendChild(label);
        });
        modalTitle.textContent = t('services.items.' + key + '.title');
        updateCalc(true);
    }

    function updateCalc(silent) {
        const area = Math.max(parseFloat(inputArea.value) || 0, 0);
        const count = $$('input:checked', list).length;
        const total = area * PRICE_PER_M2 * count;
        $('#countSelected').textContent = count;
        const sum = $('#totalAmount');
        const txt = '$' + total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        if (sum.textContent !== txt) {
            sum.textContent = txt;
            if (silent !== true && !reduceMotion) { sum.classList.remove('bump'); void sum.offsetWidth; sum.classList.add('bump'); }
        }
    }
    inputArea.addEventListener('input', updateCalc);

    function openModal(key) {
        currentService = key;
        lastFocus = document.activeElement;
        formView.hidden = false;
        okView.hidden = true;
        inputArea.value = '';
        $$('.field.invalid', modal).forEach((f) => f.classList.remove('invalid'));
        list.innerHTML = '';
        renderSubservices(key);
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        setTimeout(() => { const first = $('input', list); if (first) first.focus({ preventScroll: true }); }, 60);
    }
    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
        currentService = null;
        if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    $$('.service .btn').forEach((btn) => {
        btn.addEventListener('click', () => openModal(btn.closest('.service').dataset.service));
    });
    $$('[data-close]', modal).forEach((el) => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { if (modal.classList.contains('open')) closeModal(); setMenu(false); }
        if (e.key === 'Tab' && modal.classList.contains('open')) {
            const f = $$('button, input, [href]', modal).filter((el) => !el.disabled && el.offsetParent !== null);
            if (!f.length) return;
            const first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    $('#requestQuote').addEventListener('click', async function () {
        if (!currentService) return;
        const btn = this;
        const area = parseFloat(inputArea.value) || 0;
        const ruNames = (translations.ru.sub[currentService] || []);
        const picked = $$('input:checked', list).map((i) => ruNames[+i.dataset.idx]).filter(Boolean);

        if (!picked.length) { toast(t('toast.selectSub'), 'err'); return; }
        if (area <= 0) { toast(t('toast.area'), 'err'); inputArea.focus(); return; }

        const name = qName.value.trim();
        const contact = qContact.value.trim();
        const badName = name.length < 2;
        const badContact = !validContact(contact);
        setInvalid(qName, badName);
        setInvalid(qContact, badContact);
        if (badName || badContact) { toast(t('toast.fixFields'), 'err'); return; }

        const total = '$' + (area * PRICE_PER_M2 * picked.length).toFixed(2);
        setLoading(btn, true);
        const r = await send({
            name, contact,
            service: translations.ru.services.items[currentService].title,
            subservices: picked.join(', '),
            area: String(area),
            total
        });
        setLoading(btn, false);

        if (r.ok) {
            formView.hidden = true;
            okView.hidden = false;
            qName.value = ''; qContact.value = '';
        } else {
            console.error('Send failed:', r.error);
            toast(t('toast.error'), 'err');
        }
    });

    /* ================= Init ================= */
    root.classList.remove('js-off');
    const savedLang = safeLS.get('lang');
    applyTranslations(translations[savedLang] ? savedLang : DEFAULT_LANG);
    onScroll();
})();
