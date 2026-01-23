// Создаем конструктор класса обьекта 

export class Popap {
	constructor(classes = 'default-class') {
		this.classes = Array.isArray(classes) ? classes : [classes];
		this.popap = '';
		this.popapContent = '';
		this.popapCloseBtn = '';
		this.overlay = '';
  }

	//генерация попап
	generatePopap(content) {

		// Оверлей 
			this.overlay = this.createDomNode('div', 'overlay', 'active');
		// Попап		
			this.popap = this.createDomNode('div', 'popap', ...this.classes); // Здесь будет массив
		// Попап контент	
			this.popapContent = this.createDomNode('div', 'popap__content');
		// Кнопка закрытия
			this.popapCloseBtn = this.createDomNode('span', 'popap__close');
		//Крестик
			this.popapCloseBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.8196 20.7684L3.75299 3.96836C3.44646 3.57425 3.72731 3 4.2266 3H6.70637C6.89152 3 7.06631 3.08548 7.17998 3.23164L20.2466 20.0316C20.5532 20.4258 20.2723 21 19.773 21H17.2933C17.1081 21 16.9333 20.9145 16.8196 20.7684Z" stroke="#181C29" stroke-width="1.5"/>
<path d="M20 3L4 21" stroke="#181C29" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;

		//	this.popapCloseBtn.innerHTML = `<span class = "popap__close"></span>`;
			this.popapCloseBtn.addEventListener('click', () => this.overlay.remove());
		// была нода, стала сет контент	
			this.setContent(content);
			this.appendPopapElements();
			document.body.append(this.overlay);
	  

	

		//открытие попап
		this.openPopap();

	//Привязка собития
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
		this.popapCloseBtn.addEventListener('click', this.closePopap.bind(this));
		this.overlay.addEventListener('click', this.closePopap.bind(this));
  }
  
  openPopap() {
		console.log(this.overlay);
		document.body.append(this.overlay);
  }
  
  closePopap(e) {
		if (e.target === this.overlay || e.target === this.popapCloseBtn) {
			 this.overlay.remove();
		}
  }
}	
