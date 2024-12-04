// Создаем конструктор класса обьекта 

export class Article {
	constructor({ id, name, category, description, superpowers, ...rest }) {
	  this.id = id || ''; // Проверка, если id не передан
	  this.name = name || ''; // Проверка, если name не передан
	  this.category = category || ''; // Проверка, если category не передан
	  this.description = description || ''; // Проверка, если description не передан
	  this.superpowers = superpowers || ''; // Проверка, если superpowers не передан
	}
 
	// Генерация статьи
	generateArticle() {
	  let template = '';
	  let article = document.createElement('article');
	  article.className = 'card';
	  article.setAttribute('data-id', this.id);
 
	  // Добавление категории, если она существует
	  if (this.category) {
		 template += `<div class="ball">${this.category}</div>`;
	  }
 
	  // Проверка на наличие имени или категории
	  if (this.name || this.category) {
		 template += `<div class="static">`;
 
		 // Добавляем категорию, если она существует
		 if (this.category) {
			template += `<h4 class="btn for_health">${this.category}</h4>`;
		 }
 
		 // Добавляем имя (если оно строковое, итерируем по массиву, если это массив)
		 if (Array.isArray(this.name)) {
			this.name.forEach((name) => {
			  template += `<h3 class="text_h3">${name}</h3>`;
			});
		 } else if (this.name) {
			template += `<h3 class="text_h3">${this.name}</h3>`;
		 }
 
		 template += `</div>`;
	  }
 
	  // Добавляем описание, если оно существует
	  if (this.description) {
		 template += `<p class="description">${this.description}</p>`;
	  }
 
	  // Вставляем сгенерированный HTML в статью
	  article.innerHTML = template;
	  return article;
	}
 }
