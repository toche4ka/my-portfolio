// Создаем конструктор класса обьекта 

export class Article {
	constructor({ name, category, description, superpowers, ...rest }) {
		this.id = id;
		this.name = name;
		this.category = category;
		this.description = description;
		this.superpowers = superpowers;
	}

	// Генерируем артиклы
	generateArticle() {
		let template = '';
		let article = document.createElement('article');
		article.className = 'card';
		article.setAttribute('data-id', this.id);

		this.category &&
		(template += `<div class="ball">`)

		template += `</div>`

		if (this.name || this.category) {
			template += `<div class="static">`

			this.category &&
			(template += `<h4 class="btn for_health">${this.category}</h4>`)

			this.name.map(name => {
				template+= `<h3 class="text_h3">${this.name}</h3>`
			})

			template += `</div>`
		}

		article.innerHTML = template;
		return article;
	}
} 
