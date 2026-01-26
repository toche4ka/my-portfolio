export class Popap {
    constructor(classes = 'default-class') {
        this.classes = Array.isArray(classes) ? classes : [classes];
        this.popap = '';
        this.popapContent = '';
        this.popapCloseBtn = '';
        this.overlay = '';
    }

    generatePopap(content) {
        // Оверлей 
        this.overlay = this.createDomNode('div', 'overlay');
        
        // Попап		
        this.popap = this.createDomNode('div', 'popap', ...this.classes);
        
        // Попап контент	
        this.popapContent = this.createDomNode('div', 'popap__content');
        
        // Кнопка закрытия
        this.popapCloseBtn = this.createDomNode('span', 'popap__close');
        
        // SVG крестика
        this.popapCloseBtn.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.8196 20.7684L3.75299 3.96836C3.44646 3.57425 3.72731 3 4.2266 3H6.70637C6.89152 3 7.06631 3.08548 7.17998 3.23164L20.2466 20.0316C20.5532 20.4258 20.2723 21 19.773 21H17.2933C17.1081 21 16.9333 20.9145 16.8196 20.7684Z" stroke="#181C29" stroke-width="1.5"/>
                <path d="M20 3L4 21" stroke="#181C29" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
        `;
        
        // Контент
        this.setContent(content);
        this.appendPopapElements();
        
        // Открытие
        this.openPopap();
        
        // События
        this.bindEvents();
    }

    createDomNode(element, ...classes) {
        if (!element || typeof element !== 'string') {
            throw new Error(`Invalid tag name provided: "${element}"`);
        }
        const node = document.createElement(element);
        node.classList.add(...classes);
        return node;
    }

    setContent(content) {
        if(typeof content === 'string') {
            this.popapContent.innerHTML = content;
        } else {
            this.popapContent.innerHTML = '';
            this.popapContent.appendChild(content);
        }
    }

    appendPopapElements() {
        this.popap.append(this.popapCloseBtn);
        this.popap.append(this.popapContent);
        this.overlay.append(this.popap);
    }

    bindEvents() {
        // Закрытие по кнопке (включая клик на SVG)
        this.popapCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.close(); // ← Используем отдельный метод
        });
        
        // Закрытие по overlay
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) {
                this.close(); // ← Используем отдельный метод
            }
        });
        
        // Закрытие по ESC
        this.escHandler = (e) => {
            if (e.key === 'Escape') {
                this.close(); // ← Используем отдельный метод
            }
        };
        document.addEventListener('keydown', this.escHandler);
    }
    
    openPopap() {
        document.body.append(this.overlay);
        
        // Блокируем прокрутку
        document.body.style.overflow = 'hidden';
        
        // Добавляем класс active с небольшой задержкой для анимации
        setTimeout(() => {
            this.overlay.classList.add('active');
        }, 10);
    }
    
    // ← НОВЫЙ МЕТОД ДЛЯ ЗАКРЫТИЯ
    close() {
        // Убираем класс для анимации
        this.overlay.classList.remove('active');
        
        // ← ВАЖНО! Разблокируем скролл
        document.body.style.overflow = '';
        
        // Удаляем слушатель ESC
        document.removeEventListener('keydown', this.escHandler);
        
        // Удаляем overlay после анимации
        setTimeout(() => {
            if (this.overlay && this.overlay.parentNode) {
                this.overlay.remove();
            }
        }, 300);
    }
    
    // Старый метод (можно оставить для совместимости)
    closePopap(e) {
        if (e.target === this.overlay || 
            e.target === this.popapCloseBtn ||
            e.target.closest('.popap__close')) {
            this.close();
        }
    }
}