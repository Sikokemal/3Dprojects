// Accordion functionality
class AccordionManager {
    constructor() {
        this.accordionHeaders = document.querySelectorAll('.accordion-header');
        this.init();
    }

    init() {
        this.accordionHeaders.forEach(header => {
            header.addEventListener('click', this.toggleAccordion.bind(this));
        });
    }

    toggleAccordion(event) {
        const header = event.currentTarget;
        const targetId = header.getAttribute('data-target');
        const content = document.getElementById(targetId);
        const icon = header.querySelector('.accordion-icon');
        
        // Close other accordions
        this.closeOtherAccordions(targetId);
        
        // Toggle current accordion
        const isActive = header.classList.contains('active');
        
        if (isActive) {
            this.closeAccordion(header, content, icon);
        } else {
            this.openAccordion(header, content, icon);
        }
    }

    openAccordion(header, content, icon) {
        header.classList.add('active');
        content.classList.add('active');
        icon.textContent = '×';
        
        // Smooth scroll to the opened section
        setTimeout(() => {
            header.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }, 150);
    }

    closeAccordion(header, content, icon) {
        header.classList.remove('active');
        content.classList.remove('active');
        icon.textContent = '+';
    }

    closeOtherAccordions(currentTargetId) {
        this.accordionHeaders.forEach(header => {
            const targetId = header.getAttribute('data-target');
            if (targetId !== currentTargetId && header.classList.contains('active')) {
                const content = document.getElementById(targetId);
                const icon = header.querySelector('.accordion-icon');
                this.closeAccordion(header, content, icon);
            }
        });
    }
}

// Smooth scrolling for better user experience
class SmoothScrollManager {
    constructor() {
        this.init();
    }

    init() {
        // Add smooth scrolling to internal links if any
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', this.handleSmoothScroll.bind(this));
        });
    }

    handleSmoothScroll(event) {
        event.preventDefault();
        const targetId = event.currentTarget.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

// Model card hover effects and loading states
class ModelCardManager {
    constructor() {
        this.modelCards = document.querySelectorAll('.model-card');
        this.init();
    }

    init() {
        this.modelCards.forEach(card => {
            this.setupModelCard(card);
        });
    }

    setupModelCard(card) {
        const iframe = card.querySelector('iframe');
        const container = card.querySelector('.model-container');
        
        // Add loading indicator
        this.addLoadingIndicator(container);
        
        // Handle iframe load
        iframe.addEventListener('load', () => {
            this.removeLoadingIndicator(container);
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            this.addHoverEffect(card);
        });
        
        card.addEventListener('mouseleave', () => {
            this.removeHoverEffect(card);
        });
    }

    addLoadingIndicator(container) {
        const loader = document.createElement('div');
        loader.className = 'model-loader';
        loader.innerHTML = `
            <div class="loader-spinner"></div>
            <p>3D модель жүктелуде...</p>
        `;
        
        // Add loader styles
        loader.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: rgba(135, 206, 235, 0.1);
            z-index: 1;
            color: var(--color-educational-text);
        `;
        
        // Add spinner styles
        const spinnerStyles = document.createElement('style');
        spinnerStyles.textContent = `
            .loader-spinner {
                width: 40px;
                height: 40px;
                border: 4px solid rgba(65, 105, 225, 0.3);
                border-top: 4px solid var(--color-educational-accent);
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin-bottom: 16px;
            }
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        
        document.head.appendChild(spinnerStyles);
        container.appendChild(loader);
    }

    removeLoadingIndicator(container) {
        const loader = container.querySelector('.model-loader');
        if (loader) {
            loader.style.opacity = '0';
            loader.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                loader.remove();
            }, 300);
        }
    }

    addHoverEffect(card) {
        const info = card.querySelector('.model-info');
        if (info) {
            info.style.transform = 'translateY(-2px)';
            info.style.transition = 'transform 0.3s ease';
        }
    }

    removeHoverEffect(card) {
        const info = card.querySelector('.model-info');
        if (info) {
            info.style.transform = 'translateY(0)';
        }
    }
}

// Fun facts animation
class FunFactsManager {
    constructor() {
        this.factItems = document.querySelectorAll('.fact-item');
        this.init();
    }

    init() {
        this.observeFactItems();
    }

    observeFactItems() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        this.animateFactItem(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        this.factItems.forEach(item => {
            observer.observe(item);
        });
    }

    animateFactItem(item) {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Trigger animation
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, Math.random() * 200);
    }
}

// Enhanced card interactions
class CardInteractionManager {
    constructor() {
        this.cards = document.querySelectorAll('.component-card, .type-card, .interior-section');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener('click', this.handleCardClick.bind(this));
            card.addEventListener('mouseenter', this.handleCardHover.bind(this));
            card.addEventListener('mouseleave', this.handleCardLeave.bind(this));
        });
    }

    handleCardClick(event) {
        const card = event.currentTarget;
        this.addClickEffect(card);
    }

    handleCardHover(event) {
        const card = event.currentTarget;
        const icon = card.querySelector('.component-icon, .section-icon, .type-size');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
            icon.style.transition = 'transform 0.3s ease';
        }
    }

    handleCardLeave(event) {
        const card = event.currentTarget;
        const icon = card.querySelector('.component-icon, .section-icon, .type-size');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    }

    addClickEffect(card) {
        card.style.transform = 'scale(0.98)';
        card.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 100);
    }
}

// Scroll-to-top functionality
class ScrollToTopManager {
    constructor() {
        this.createScrollButton();
        this.init();
    }

    createScrollButton() {
        const button = document.createElement('button');
        button.innerHTML = '⬆️';
        button.className = 'scroll-to-top';
        button.setAttribute('aria-label', 'Жоғарыға көтерілу');
        
        button.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--color-educational-accent);
            color: white;
            border: none;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        `;
        
        document.body.appendChild(button);
        this.scrollButton = button;
    }

    init() {
        window.addEventListener('scroll', this.handleScroll.bind(this));
        this.scrollButton.addEventListener('click', this.scrollToTop.bind(this));
    }

    handleScroll() {
        if (window.pageYOffset > 300) {
            this.scrollButton.style.opacity = '1';
            this.scrollButton.style.visibility = 'visible';
        } else {
            this.scrollButton.style.opacity = '0';
            this.scrollButton.style.visibility = 'hidden';
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Theme manager for better user experience
class ThemeManager {
    constructor() {
        this.init();
    }

    init() {
        this.detectSystemTheme();
        this.addThemeToggle();
    }

    detectSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            // User prefers dark mode - but we'll keep our educational bright theme
            console.log('Dark mode detected, but maintaining bright educational theme');
        }
    }

    addThemeToggle() {
        // Add theme toggle button in the future if needed
        // For now, we maintain the bright educational theme
    }
}

// Initialize all managers when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏗️ Киіз үй сайты жүктелуде...');
    
    // Initialize all functionality
    new AccordionManager();
    new SmoothScrollManager();
    new ModelCardManager();
    new FunFactsManager();
    new CardInteractionManager();
    new ScrollToTopManager();
    new ThemeManager();
    
    console.log('✅ Киіз үй сайты дайын!');
    
    // Add welcome message
    setTimeout(() => {
        console.log('🏕️ Қазақ киіз үйімен танысуға қош келдіңіз!');
    }, 1000);
});

// Error handling for iframes
window.addEventListener('error', (event) => {
    if (event.target.tagName === 'IFRAME') {
        console.warn('3D модель жүктелмеді:', event.target.title);
        const container = event.target.closest('.model-container');
        if (container) {
            const errorMsg = document.createElement('div');
            errorMsg.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                text-align: center;
                color: var(--color-educational-text);
                background: rgba(255, 255, 255, 0.9);
                padding: 20px;
                border-radius: 8px;
            `;
            errorMsg.innerHTML = '<p>3D модель жүктелмеді.<br>Қайта жүктеп көріңіз.</p>';
            container.appendChild(errorMsg);
        }
    }
}, true);

// Performance optimization
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        // Preload next sections for better UX
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    });
}

// Export for potential future use
window.KiizUyApp = {
    AccordionManager,
    ModelCardManager,
    FunFactsManager,
    CardInteractionManager,
    ScrollToTopManager,
    ThemeManager
};