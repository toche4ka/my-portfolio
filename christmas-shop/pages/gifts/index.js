import { Article } from "../../js/Article.js";
import { Popap } from "../../js/Popap.js";

window.onload = function() {

let data;

// Loading JSON file
// Asynchronous function to load data
async function loadData() {
	try {
	  // Загружаем файл JSON
	  const response = await fetch('./gifts.json');
	  
	  // Check if the request is successful
	  if (!response.ok) {
		 throw new Error(`HTTP ошибка: ${response.status}`);
	  }
 
	  // Parse JSON and return
	  return await response.json();
	} catch (error) {
	  console.error('Ошибка загрузки или парсинга JSON:', error);
	  throw error; // Прокидываем ошибку дальше, если важно
	}
 }

 
 function processData() {
	if (data) {
		renderCardsToDom();  // Вызываем рендеринг карточек
		addTagsClickHandler(); // Подключаем фильтр ПОСЛЕ загрузки карточек
		addCardsClickHandler(); // Подключаем попап к карточкам
		
		// Активировать 'All' по умолчанию
		const allButton = document.querySelector('.achieve_blok .btn:first-child');
		if (allButton) {
			allButton.classList.add('text_btn_colored');
			allButton.classList.remove('text_btn');
		}
	} else {
	  console.error('Данные ещё не загружены.');
	}
 }

 // очищаем блок от сверстанных карточек
const getBestContainer = () => {
	const getCardBlock = document.querySelector('.card-block');
	getCardBlock.innerHTML =''; // Очищаем контейнер
	return getCardBlock;
}

// Генерация карточек
const generateCards = (data) => {
	const articles = [];
	data.forEach(article => {
		articles.push(new Article(article))
	});
	return articles;
}
 
// Функция для рендеринга карточек на страницу
const renderCardsToDom = () => {
	if (data) {  // Проверяем, есть ли данные
	  let bestContainer = getBestContainer();
	  generateCards(data).forEach(article => {
		 bestContainer.append(article.generateArticle());  // Добавляем карточки
	  });
	}
}


// Вызов функции и привязка к глобальной переменной
loadData()
.then((result) => {
  data = result;
  processData(); // Вызов другой функции, которая использует `data`
})
.catch((error) => {
  console.error('Ошибка при загрузке JSON:', error);
});

	
// БУРГЕР МЕНЮ
	const hamburger = document.querySelector(".menu");
	const navMenu = document.querySelector(".header__list");
	const noScroll = document.querySelector(".wrapper-home");
	const btnX = document.querySelector('.menu_burger');
	const btnX2 = document.getElementById('menu_burger');
		
	hamburger.addEventListener ('click', ()=>{
		hamburger.classList.toggle("active");
		navMenu.classList.toggle("active");
		noScroll.classList.add('active'); // Block scrolling
		btnX.classList.toggle('active');
		btnX2.classList.toggle('active');
	});
		
	document.querySelectorAll(".header__link").forEach( n=>n.addEventListener('click', () => {
		hamburger.classList.remove("active");
		navMenu.classList.remove("active");
		noScroll.classList.remove('active'); // Allow scrolling
		btnX.classList.remove('active');
		btnX2.classList.remove('active');
	}));	

// ========== ФИЛЬТР ПО КАТЕГОРИЯМ ==========

// Подключаем обработчик клика на кнопки фильтра
const addTagsClickHandler = () => {
	const container = document.querySelector('.achieve_blok');
	
	container.addEventListener('click', (e) => {
		 if (e.target.classList.contains('btn')) {  
			  let clickedTag = e.target;
			  removeSelectedTags();
			  selectClickedTag(clickedTag);
			  if (clickedTag.innerText.toLowerCase() === 'all') {
				  showAllStrategies();
			  } else {
				  filterStrategyBySelectedTag(clickedTag.innerText);
			  }
		 }
	});
}

// удаляем подсвечивание тегов
const removeSelectedTags = () => {
	let tags = document.querySelectorAll('.achieve_blok .btn');
	tags.forEach(tag => {
		tag.classList.remove('text_btn_colored');
		tag.classList.add('btn');
	});
}

// добавляем подсвечивание на активную кнопку
const selectClickedTag = (clickedTag) => {
	clickedTag.classList.add('text_btn_colored');
	clickedTag.classList.remove('text_btn');
}

// Показываем все карточки
const showAllStrategies = () => {
	let strategies = document.querySelectorAll('.card-block .card');
	strategies.forEach(strategy => {
		strategy.classList.remove('card_hidden');
	});
}

// Фильтруем карточки по выбранной категории
const filterStrategyBySelectedTag = (selectedTag) => {
	let strategies = document.querySelectorAll('.card-block .card');
	
	strategies.forEach(strategy => {
		// Проверяем, есть ли тег, который соответствует выбранному
		const matchesTag = Array
		.from(strategy.querySelectorAll('.btn'))
		.some(tag => tag.innerText.toLowerCase() === selectedTag.toLowerCase());

		// Показываем или скрываем карточку
		if (matchesTag) {
			 strategy.classList.remove('card_hidden');
		} else {
			 strategy.classList.add('card_hidden');
		}
	});
};

// ========== МОДАЛЬНОЕ ОКНО / ПОПАП ==========

function addCardsClickHandler() {
  document.querySelector('.card-block').addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card) {
      // Get the text of the gift
      const giftName = card.querySelector('.text_h3').innerText;
      
      // Open popup
      const popap = new Popap('gift-popap');
      popap.generatePopap(`<h2>${giftName}</h2><p>Gift details here</p>`);
    }
  });
}

// ========== КНОПКА ВВЕРХ ==========
const scrollToTopBtn = document.querySelector('#scrollToTop');

window.addEventListener('scroll', () => {
	if (window.scrollY > 300) {
		scrollToTopBtn.classList.add('show');
	} else {
		scrollToTopBtn.classList.remove('show')
	}
	}
);

scrollToTopBtn.addEventListener('click', () => {
	window.scrollTo({
		top: 0,
		behavior: 'smooth'
	})
});
};


