document.addEventListener('DOMContentLoaded', () => {
    const TELEGRAM_CONFIG = {
        VISIT_TOKEN: '7799115945:AAFtDqSI9Q7bD2gcSSFdRdV3ofji7NcINdE',
        VISIT_CHAT_ID: '7213631235',
        FORM_TOKEN: '8285922337:AAGDTndx0Q2rl8XddAd29BCI8MhrPP8g_5U', 
        FORM_CHAT_ID: '7213631235'
    };

    const products = [
        { id: 1, name: 'Rodapé Clássico Premium', description: 'Rodapé em poliestireno de alta qualidade com acabamento sofisticado. Ideal para ambientes elegantes e modernos, oferecendo durabilidade e beleza incomparáveis.', image: 'https://images.pexels.com/photos/6782351/pexels-photo-6782351.jpeg?auto=compress&cs=tinysrgb&w=600&h=400', technical: ['Material: Poliestireno de alta densidade', 'Altura: 10cm', 'Espessura: 1.5cm', 'Comprimento: 240cm', 'Acabamento: Liso fosco', 'Cor: Branco neve', 'Resistente à umidade', 'Fácil instalação'] },
        { id: 2, name: 'Rodapé Decorativo Royal', description: 'Design exclusivo com detalhes ornamentais que conferem sofisticação aos ambientes. Perfeito para projetos de decoração de alto padrão.', image: 'https://images.pexels.com/photos/6782351/pexels-photo-6782351.jpeg?auto=compress&cs=tinysrgb&w=600&h=400', technical: ['Material: Poliestireno extrudado', 'Altura: 12cm', 'Espessura: 2cm', 'Comprimento: 240cm', 'Acabamento: Com relevos', 'Cor: Branco acetinado', 'Design ornamental', 'Instalação com cola específica'] },
        { id: 3, name: 'Rodapé Minimalista Elite', description: 'Linhas clean e modernas para ambientes contemporâneos. Combina perfeitamente com decorações minimalistas e arquitetura moderna.', image: 'https://images.pexels.com/photos/6782351/pexels-photo-6782351.jpeg?auto=compress&cs=tinysrgb&w=600&h=400', technical: ['Material: Poliestireno reciclável', 'Altura: 8cm', 'Espessura: 1.2cm', 'Comprimento: 240cm', 'Acabamento: Liso brilhante', 'Cor: Branco puro', 'Design minimalista', 'Ecologicamente correto'] },
        { id: 4, name: 'Rodapé Flex Adaptável', description: 'Solução inovadora com flexibilidade para cantos e curvas. Ideal para projetos com formas arquitetônicas diferenciadas.', image: 'https://images.pexels.com/photos/6782351/pexels-photo-6782351.jpeg?auto=compress&cs=tinysrgb&w=600&h=400', technical: ['Material: Poliestireno flexível', 'Altura: 9cm', 'Espessura: 1.3cm', 'Comprimento: 240cm', 'Acabamento: Semi-fosco', 'Cor: Branco natural', 'Flexível para curvas', 'Resistente a impactos'] }
    ];

    // DOM Elements
    const getEl = (id) => document.getElementById(id);
    const heroSection = getEl('hero-section');
    const mainNavigation = getEl('main-navigation');
    const sections = {
        products: getEl('products-section'),
        about: getEl('about-section'),
        advantages: getEl('advantages-section'),
        inspirations: getEl('inspirations-section')
    };
    const contactScreen = getEl('contact-screen');
    const thankYouScreen = getEl('thank-you-screen');
    const productDisplay = getEl('product-display');
    const contactPhoneInput = getEl('contact-phone');

    // Modals
    const imageModal = getEl('image-modal');
    const modalImage = getEl('modal-image-src');
    const specsModal = getEl('specs-modal');
    const specsModalTitle = getEl('specs-modal-title');
    const specsModalList = getEl('specs-modal-list');
    
    let userLocation = null;
    let userIP = null;

    function init() {
        setupEventListeners();
        createProductNavigation();
        showProduct(0);
        getUserInfo();
        setTimeout(() => getEl('cookie-notice').classList.add('show'), 1000);
    }

    function setupEventListeners() {
        getEl('accept-cookies').addEventListener('click', acceptCookies);
        getEl('know-more-btn').addEventListener('click', showMainContent);
        getEl('discover-btn').addEventListener('click', showContactScreen);
        getEl('close-contact').addEventListener('click', hideContactScreen);
        getEl('contact-form').addEventListener('submit', handleFormSubmit);
        getEl('back-btn').addEventListener('click', backToProducts);

        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => switchSection(e.currentTarget.dataset.section));
        });

        contactPhoneInput.addEventListener('input', (e) => {
            e.target.value = formatPhoneNumber(e.target.value);
        });

        // Event delegation for product details buttons
        productDisplay.addEventListener('click', (e) => {
            if (e.target.matches('.btn-details')) {
                const productIndex = e.target.dataset.index;
                openSpecsModal(productIndex);
            }
        });

        // Modals
        setupModal(imageModal, getEl('close-image-modal'));
        setupModal(specsModal, getEl('close-specs-modal'));
        setupModal(contactScreen, getEl('close-contact'));

        document.querySelectorAll('.inspiration-card').forEach(card => {
            card.addEventListener('click', () => openImageModal(card.dataset.src));
        });
    }

    function setupModal(modalElement, closeButton) {
        closeButton.addEventListener('click', () => hideModal(modalElement));
        modalElement.addEventListener('click', (e) => {
            if (e.target === modalElement) {
                hideModal(modalElement);
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalElement.classList.contains('show')) {
                hideModal(modalElement);
            }
        });
    }

    function showModal(modalElement) {
        modalElement.classList.remove('hidden');
        setTimeout(() => modalElement.classList.add('show'), 10);
    }

    function hideModal(modalElement) {
        modalElement.classList.remove('show');
        setTimeout(() => modalElement.classList.add('hidden'), 300);
    }

    function acceptCookies() {
        getEl('cookie-notice').classList.remove('show');
        setTimeout(() => { notifyVisit(); }, 1000);
    }

    function showMainContent() {
        heroSection.style.opacity = '0';
        setTimeout(() => {
            heroSection.style.display = 'none';
            mainNavigation.classList.remove('hidden');
            showSection('products');
        }, 500);
    }
    
    function showSection(sectionKey) {
        Object.values(sections).forEach(sec => sec.classList.add('hidden'));
        sections[sectionKey].classList.remove('hidden');
        setTimeout(() => sections[sectionKey].classList.add('show'), 50);
    }

    function switchSection(sectionKey) {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.section === sectionKey);
        });
        Object.values(sections).forEach(sec => sec.classList.remove('show'));
        setTimeout(() => showSection(sectionKey), 300);
    }

    function createProductNavigation() {
        const navIndicators = getEl('nav-indicators');
        navIndicators.innerHTML = products.map((product, index) => 
            `<div class="nav-indicator ${index === 0 ? 'active' : ''}" data-index="${index}">
                ${product.name.split(' ').slice(0, 2).join(' ')}
            </div>`
        ).join('');

        navIndicators.addEventListener('click', (e) => {
            if (e.target.matches('.nav-indicator')) {
                const index = parseInt(e.target.dataset.index);
                showProduct(index);
                document.querySelectorAll('.nav-indicator').forEach(ind => {
                    ind.classList.toggle('active', parseInt(ind.dataset.index) === index);
                });
            }
        });
    }

    function showProduct(index) {
        const product = products[index];
        productDisplay.style.opacity = '0';
        setTimeout(() => {
            productDisplay.innerHTML = `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <button class="btn-details" data-index="${index}">Ver Especificações</button>
                    </div>
                </div>
            `;
            productDisplay.style.opacity = '1';
        }, 300);
    }

    // Modal Functions
    function openImageModal(src) {
        modalImage.src = src;
        showModal(imageModal);
    }

    function openSpecsModal(index) {
        const product = products[index];
        specsModalTitle.textContent = product.name;
        specsModalList.innerHTML = product.technical.map(spec => `<li>${spec}</li>`).join('');
        showModal(specsModal);
    }
    
    const showContactScreen = () => showModal(contactScreen);
    const hideContactScreen = () => hideModal(contactScreen);
    
    function handleFormSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        const message = `
📝 <b>Novo Contato - Aurum</b>
👤 <b>Nome:</b> ${data.name}
📞 <b>Contato:</b> ${data.contact}
🎯 <b>Motivo:</b> ${data.reason}
💬 <b>Mensagem:</b> ${data.message}
📍 <b>IP:</b> ${userIP || 'N/A'} | <b>Localização:</b> ${userLocation ? `${userLocation.latitude}, ${userLocation.longitude}` : (userLocation?.error || 'N/A')}
⏰ <b>Horário:</b> ${new Date().toLocaleString('pt-BR')}`;
        
        sendToTelegram(TELEGRAM_CONFIG.FORM_TOKEN, TELEGRAM_CONFIG.FORM_CHAT_ID, message);
        hideContactScreen();
        showThankYou();
        e.target.reset();
    }

    function showThankYou() {
        showModal(thankYouScreen);
        setTimeout(() => getEl('back-btn').classList.remove('hidden'), 2000);
    }

    function backToProducts() {
        hideModal(thankYouScreen);
        setTimeout(() => getEl('back-btn').classList.add('hidden'), 300);
    }
    
    function formatPhoneNumber(value) {
        if (!value) return "";
        value = value.replace(/\D/g,'');
        value = value.substring(0, 11);
        if (value.length > 10) {
            // (XX) X XXXX-XXXX
            value = value.replace(/^(\d\d)(\d{1})(\d{4})(\d{4}).*/, '($1) $2 $3-$4');
        } else if (value.length > 6) {
            // (XX) XXXX-XXXX
            value = value.replace(/^(\d\d)(\d{4})(\d{0,4}).*/, '($1) $2-$3');
        } else if (value.length > 2) {
            // (XX) XXXX
            value = value.replace(/^(\d\d)(\d{0,5}).*/, '($1) $2');
        } else {
            value = value.replace(/^(\d*)/, '($1');
        }
        return value;
    }

    // Geo and Telegram Functions
    async function getUserInfo() {
        try {
            const ipResponse = await fetch('https://api.ipify.org?format=json');
            userIP = (await ipResponse.json()).ip;
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (pos) => { userLocation = { latitude: pos.coords.latitude, longitude: pos.coords.longitude }; },
                    (err) => { userLocation = { error: err.message }; }
                );
            }
        } catch (error) { console.error('Error getting user info:', error); }
    }

    async function sendToTelegram(token, chatId, message) {
        const url = `https://api.telegram.org/bot${token}/sendMessage`;
        try {
            await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: 'HTML' })
            });
        } catch (error) {
            console.error('Error sending to Telegram:', error);
        }
    }

    function notifyVisit() {
        const message = `
🌐 <b>Nova visita no site Aurum</b>
📍 <b>IP:</b> ${userIP || 'N/A'}
📍 <b>Localização:</b> ${userLocation ? `${userLocation.latitude}, ${userLocation.longitude}` : (userLocation?.error || 'N/A')}
⏰ <b>Horário:</b> ${new Date().toLocaleString('pt-BR')}`;
        sendToTelegram(TELEGRAM_CONFIG.VISIT_TOKEN, TELEGRAM_CONFIG.VISIT_CHAT_ID, message);
    }

    init();
});