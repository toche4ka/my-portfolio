import { Article } from "../../js/Article.js";
import { Popap } from "../../js/Popap.js";

window.onload = function() {

let data;

// ========== ФУНКЦИЯ ПЕРЕМЕШИВАНИЯ ==========
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
    }
    return shuffled;
}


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

 // очищаем блок от сверстанных карточек (очистка контейнера)
const getBestContainer = () => {
	const getCardBlock = document.querySelector('.card-block');
	getCardBlock.innerHTML =''; // Очищаем контейнер
	return getCardBlock;
}

// Генерация карточек
const generateCards = (data) => {
	const articles = [];
	data.forEach((article, index) => {            // ← С индексом!!!!!!
		  // Передаем весь объект + индекс
		articles.push(new Article(article, index))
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


// ========== ФИЛЬТР ПО КАТЕГОРИЯМ ==========
/*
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
*/ 
function addTagsClickHandler() {
    const buttons = document.querySelectorAll('.achieve_blok .btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Убираем активный класс
            buttons.forEach(btn => {
                btn.classList.remove('text_btn_colored');
                btn.classList.add('text_btn');
            });
            
            // Добавляем активный класс
            button.classList.add('text_btn_colored');
            button.classList.remove('text_btn');
            
            const category = button.textContent.toLowerCase().trim();
            
            let filteredData;
            
            if (category === 'all') {
                filteredData = [...data];
            } else {
                filteredData = data.filter(gift => {
                    const normalized = gift.category.toLowerCase().replace(/\s+/g, ' ');
                    return normalized.includes(category.replace('for ', ''));
                });
            }
            
            // Перемешиваем (опционально)
            // filteredData = shuffleArray(filteredData);
            
            // Отрисовываем
            const container = getBestContainer();
            generateCards(filteredData).forEach(article => {
                container.append(article.generateArticle());
            });
        });
    });
}

/*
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
*/
// ========== МОДАЛЬНОЕ ОКНО / ПОПАП ==========


function fillModalContent(gift, index) {
    const normalizedCategory = gift.category.toLowerCase().replace(/\s+/g, ' ');
    
    const categoryClass = {
        'for work': 'ball',
        'for health': 'ball_2',
        'for harmony': 'ball_4',
        'work': 'ball',
        'health': 'ball_2',
        'harmony': 'ball_4'
    }[normalizedCategory] || 'ball';
    
    const categoryColor = {
        'for work': '#4361FF',
        'for health': '#06A44F',
        'for harmony': '#FF43F7',
        'work': '#4361FF',
        'health': '#06A44F',
        'harmony': '#FF43F7'
    }[normalizedCategory] || '#4361FF';
    
       // ========== ГЕНЕРАЦИЯ ЗВЕЗДОЧЕК (SVG СНЕЖИНКИ) ==========
   function generateStars(value) {
    const numValue = parseInt(value.toString().replace('+', ''));
    const filledStars = Math.ceil(numValue / 100);
    
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < filledStars) {
            stars += '<span class="star-filled">❄</span>';
        } else {
            stars += '<span class="star-empty">❄</span>';
        }
    }
    
    return stars;
}
    
    // ========== ГЕНЕРАЦИЯ СУПЕРСПОСОБНОСТЕЙ ==========
    function generateSuperpowers(superpowers) {
        if (!superpowers) {
            return '<p style="text-align: center; color: #999;">Superpowers coming soon!</p>';
        }
        
        let html = '<div class="superpowers-grid">';
        
        for (let [key, value] of Object.entries(superpowers)) {
            const cleanValue = value.toString().replace('+', '');
            
            // Capitalize first letter: live → Live
            const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1).toLowerCase();
            
            html += `
                <div class="superpower-row">
                    <span class="superpower-name">${capitalizedKey}</span>
                    <div class="superpower-right">
                        <span class="superpower-value">+${cleanValue}</span>
                        <span class="superpower-stars">${generateStars(cleanValue)}</span>
                    </div>
                </div>
            `;
        }
        
        html += '</div>';
        return html;
    }
    
    // ========== HTML МОДАЛКИ ==========
    return `
        <div class="modal-card">
            <div class="${categoryClass} modal-image"></div>
            
            <div class="modal-text">
                <h4 class="modal-category" style="color: ${categoryColor}">
                    ${gift.category.toUpperCase()}
                </h4>
                
                <h3 class="modal-title">${gift.name}</h3>
                
                <p class="modal-description">${gift.description}</p>
                
                <div class="modal-superpowers">
                    <h4 class="superpowers-title">ADDS SUPERPOWERS TO:</h4>
                    ${generateSuperpowers(gift.superpowers)}
                </div>
            </div>
        </div>
    `;
}

function addCardsClickHandler() {
    document.querySelector('.card-block').addEventListener('click', (e) => {
        const card = e.target.closest('.card');
        if (!card) return;
        
        const giftIndex = parseInt(card.dataset.index);
        const gift = data[giftIndex];
        
        if (gift) {
            console.log('Открываем попап для:', gift.name);
            
            const content = fillModalContent(gift, giftIndex);
            const popap = new Popap('gift-popap');
            popap.generatePopap(content);
            
        } else {
            console.error('Подарок не найден! Index:', giftIndex);
        }
    });
}
// ========== ИНИЦИАЛИЗАЦИЯ ==========
loadData()
    .then((result) => {
        // ← ПЕРЕМЕШИВАЕМ ПРИ ЗАГРУЗКЕ!
        data = shuffleArray(result);
        
        console.log('Загружено подарков:', data.length);
        console.log('Данные перемешаны!');
        
        processData();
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


