// Создаем конструктор класса обьекта 
	export class Article {
    // ========== ОДИН конструктор ==========
    constructor(data, index) {
        // Деструктуризация ВНУТРИ конструктора
        const { 
            id, 
            name, 
            category, 
            description, 
            superpowers, 
            ...rest 
        } = data;
        
        console.log('Создаем карточку:', name, 'Index:', index);
        
        // Сохраняем данные
        this.data = data;  // Весь объект
        this.index = index;  // Индекс
        this.id = id || index;
        this.name = name || '';
        this.category = category || '';
        this.description = description || '';
        this.superpowers = superpowers || {};
        this.rest = rest;
    }
    
    // ========== Генерация карточки ==========
    generateArticle() {
        // Создаем карточку
        const card = this.createDomNode('article', 'card');
        
        // ← ВАЖНО! Добавляем индекс
        card.dataset.index = this.index;
        
        // Определяем класс изображения
        const imageClass = this.getCategoryImageClass();
        
        // Создаем элементы
        const imageDiv = this.createDomNode('div', imageClass);
        const staticDiv = this.createDomNode('div', 'static');
        
        // Категория
		   const categoryClass = this.getCategoryCssClass();
        const categoryElem = this.createDomNode('h4', 'btn', categoryClass);
        categoryElem.textContent = this.category;
        
        // Название (может быть массив или строка)
        if (Array.isArray(this.name)) {
            this.name.forEach((name) => {
                const titleElem = this.createDomNode('h3', 'text_h3');
                titleElem.textContent = name;
                staticDiv.append(titleElem);
            });
        } else if (this.name) {
            const titleElem = this.createDomNode('h3', 'text_h3');
            titleElem.textContent = this.name;
            staticDiv.append(titleElem);
        }
        
        // Добавляем категорию в начало
        staticDiv.prepend(categoryElem);
        
        // Собираем карточку
        card.append(imageDiv, staticDiv);
        
        return card;  // ← Возвращаем card, не article!
    }
    
    // ========== Вспомогательные методы ==========
    
    getCategoryImageClass() {
        // Нормализуем категорию (убираем "For ", приводим к lowercase)
        const normalized = this.category
            .replace(/^For\s+/i, '')
            .toLowerCase()
            .trim();
        
        const classes = {
            'work': 'ball',
            'health': 'ball_2',
            'harmony': 'ball_4'
        };
        
        return classes[normalized] || 'ball';
    }
    
    getCategoryCssClass() {
        // Нормализуем категорию
        const normalized = this.category
            .replace(/^For\s+/i, '')
            .toLowerCase()
            .trim();
        
        const classes = {
            'work': 'for_work',
            'health': 'for_health',
            'harmony': 'for_harmony'
        };
        
        return classes[normalized] || 'for_work';
    }
    
    createDomNode(element, ...classes) {
        if (!element || typeof element !== 'string') {
            throw new Error(`Invalid tag name provided: "${element}"`);
        }
        
        const node = document.createElement(element);
        
        if (classes.length > 0) {
            node.classList.add(...classes);
        }
        
        return node;
    }
}
