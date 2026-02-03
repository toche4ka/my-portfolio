window.onload = function() {


// ТАЙМЕР
const days = document.querySelector('.days');
const hours = document.querySelector('.hours');
const minutes = document.querySelector('.minutes');
const seconds = document.querySelector('.seconds');

//создана переменная для объекта Date, с методом для получения текущего года
const currentDate = new Date().getFullYear();

//Достаем дату Нового года(текущий год + 1)
// eslint-disable-next-line no-unused-vars
const newYear = new Date(`1 Jan ${currentDate + 1} 00:00:00`);

//Создаем функцию, чтобы определить значение текущего времени секундах по Unix системе(секунды с начала года)
function totalScoreInSec() {
	// Текущая дата в миллисекундах (время по Гринвичу)
	const todayDate = Date.now();
	
	// Устанавливаем дату Нового года (1 января следующего года) в формате UTC

	const currentYear = new Date().getUTCFullYear();
  	const newYear = new Date(Date.UTC(currentYear + 1, 0, 1)); // 1 января следующего года, UTC

// Разница между Новым годом и текущей датой
	const dateDifference = newYear - todayDate;
	
	//преобразуем общий вывод Юникс числа в дни, часы, минуты и секунды
	const day = Math.floor(dateDifference / 1000 / 60 / 60 / 24);
	const hrs = Math.floor((dateDifference / 1000 / 60 / 60) % 24);
	const min = Math.floor((dateDifference / 1000 / 60) % 60);
	const sec = Math.floor((dateDifference / 1000) % 60);

	days.innerHTML = day;
	hours.innerHTML = hrs;
	minutes.innerHTML = min;
	seconds.innerHTML = sec;
}

setInterval(totalScoreInSec, 1000);

// БУРГЕР МЕНЮ

const hamburger = document.querySelector(".menu");
const navMenu = document.querySelector(".header__list");
const noScroll = document.querySelector(".wrapper-home");
const btnX = document.querySelector('.menu_burger');
const btnX2 = document.getElementById('menu_burger');
	
hamburger.addEventListener ('click', ()=>{
	hamburger.classList.toggle("active");
	navMenu.classList.toggle("active");
	noScroll.classList.add('active'); // Блокируем прокрутку
	btnX.classList.toggle('active');
	btnX2.classList.toggle('active');
});
	
document.querySelectorAll(".header__link").forEach( n=>n.addEventListener('click', () => {
		hamburger.classList.remove("active");
		navMenu.classList.remove("active");
		noScroll.classList.remove('active'); // Разрешаем прокрутку
		btnX.classList.remove('active');
		btnX2.classList.remove('active');
	}));	


// ========== МОДАЛЬНОЕ ОКНО / ПОПАП ==========
let data; // данные из JSON

// Loading JSON file
async function loadData() {
    try {
        const response = await fetch('../../pages/gifts/gifts.json');
        
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Ошибка загрузки или парсинга JSON:', error);
        throw error;
    }
}

// Найти подарок по имени 
function findGiftByName(name) {
    return data.find(gift => gift.name === name);
}

// Получить название из карточки
function getCardName(cardElement) {
    const nameElement = cardElement.querySelector('.text_h3');
    return nameElement.textContent.trim();
}

// Обработчик клика 
function handleCardClick(event) {
    const card = event.currentTarget;
    const giftName = getCardName(card);
    
    console.log('Кликнули на карточку:', giftName); // Проверка
    
    const giftData = findGiftByName(giftName);
    console.log('Данные из JSON:', giftData); // Проверка
    
    if (giftData) {
        console.log('Открываем модалку для:', giftName);
         openModal(giftData);
    } else {
        console.error('Подарок не найден в JSON!', giftName);
    }
}

// Устанавливаем слушатели 
function setupCardClicks() {
    const allCards = document.querySelectorAll('.card-block .card'); // ← ИСПРАВЛЕНО!
    
    console.log('Найдено карточек:', allCards.length); // Для проверки
    
    allCards.forEach(card => {
        card.addEventListener('click', handleCardClick);
    });
}

// Рандом 4 случайные карточки
function displayRandomCards() {
    const allCards = document.querySelectorAll('.card-block .card');
    const randomCards = Array.from(allCards)
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);
    
    // Скрываем все карточки
    allCards.forEach(card => card.style.display = 'none');
    
    // Показываем выбранные карточки
    randomCards.forEach(card => card.style.display = 'block');
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
loadData()
    .then(result => {
        data = result;
        console.log('Загружено подарков:', data.length);
        
        displayRandomCards();    // Показываем случайные карточки
        setupCardClicks();       // Устанавливаем слушатели
    })
    .catch(error => {
        console.error('Ошибка инициализации:', error);
    });

	
function createModalContent(gift) {
    // Главный контейнер
    const content = document.createElement('div');
    content.className = 'popap__content';
    
    // Карточка модалки
    const modalCard = document.createElement('div');
    modalCard.className = 'modal-card';
    
    // Изображение
    const imageDiv = document.createElement('div');
    const imageClass = getImageClass(gift.category);
    imageDiv.className = `${imageClass} modal-image`;
    
    // Текстовый блок
    const textDiv = document.createElement('div');
    textDiv.className = 'modal-text';
    
    // Категория
    const category = document.createElement('h4');
    category.className = 'modal-category';
    category.textContent = gift.category.toUpperCase();
    category.style.color = getCategoryColor(gift.category);
    
    // Название
    const title = document.createElement('h3');
    title.className = 'modal-title';
    title.textContent = gift.name;
    
    // Описание
    const description = document.createElement('p');
    description.className = 'modal-description';
    description.textContent = gift.description;

	 const superpowersDiv = document.createElement('div');
    superpowersDiv.className = 'modal-superpowers';

	const superpowersTitle = document.createElement('h4');
	superpowersTitle.className = 'superpowers-title';
	superpowersTitle.textContent = 'ADDS SUPERPOWERS TO:';

	const superpowersList = document.createElement('div');
	superpowersList.className = 'superpowers-grid';
	superpowersList.innerHTML = generateSuperpowers(gift.superpowers);
  // Собираем текстовый блок
	superpowersDiv.append(superpowersTitle, superpowersList);
	textDiv.append(category, title, description, superpowersDiv);
    
    // Собираем карточку
    modalCard.append(imageDiv, textDiv);
    
    // Собираем контент
    content.append(modalCard);
    
    return content;
}

// Сделать первую букву заглавной
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function getImageClass(category) {
	// Нормализуем категорию (убираем "For " и приводим к lowercase)
    const normalized = category.replace(/^For\s+/i, '').toLowerCase();
    // Класс изображения по категории
    const classes = {
    'work': 'ball',
    'health': 'ball_2',
    'harmony': 'ball_4'
};
    
    return classes[normalized] || 'ball';
}
function getCategoryColor(category) {
    const normalized = category.replace(/^For\s+/i, '').toLowerCase();
    
    const colors = {
        'work': '#4361FF',
        'health': '#06A44F',
        'harmony': '#FF43F7'
    };
    
    return colors[normalized] || '#4361FF'; // ← добавили return!
}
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
		  
		  let html = '';
		  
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
		  
		  //html += '</div>';
		  return html;
	 }

	function openModal(gift) {
    console.log('=== openModal НАЧАЛО ===');
 // Проверяем есть ли уже открытая модалка
	  const existingOverlay = document.querySelector('.overlay');
    if (existingOverlay) {
        existingOverlay.remove(); // Удаляем старую
    }
    
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    console.log('1. overlay создан');
    
    const popup = document.createElement('div');
    popup.className = 'popap';
    console.log('2. popup создан');
    
    const closeBtn = document.createElement('span');
    closeBtn.className = 'popap__close';
    closeBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M20 3L4 21" stroke="#181C29" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M4 3L20 21" stroke="#181C29" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
    `;
    console.log('3. closeBtn создан');
    
    const content = createModalContent(gift);
    console.log('4. content создан:', content);
    
    popup.append(closeBtn, content);
    console.log('5. popup собран');
    
    overlay.append(popup);
    console.log('6. overlay собран');
    
    document.body.append(overlay);
    console.log('7. overlay добавлен в body');
    console.log('7.1 overlay в DOM?', !!document.querySelector('.overlay'));
     // ← ЗАМЕНЯЕМ блокировку скролла на это:
    document.body.classList.add('modal-open');
    document.documentElement.style.overflow = 'hidden'; // для iOS
    setTimeout(() => {
        overlay.classList.add('active');
        console.log('8. active добавлен');
        console.log('8.1 overlay.active в DOM?', !!document.querySelector('.overlay.active'));
    }, 10);
    
    setupModalClose(overlay, closeBtn);
    console.log('=== openModal КОНЕЦ ===');
}

function setupModalClose(overlay, closeBtn) {
    function close() {
        overlay.classList.remove('active');
        document.body.classList.remove('modal-open');//разблокировка скролла
        document.documentElement.style.overflow = ''; // для iOS
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.remove();
            }
        }, 300);
    }
    
    // Закрытие по крестику
    closeBtn.addEventListener('click', close);
    
    // Закрытие по overlay
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });
    
    // Закрытие по ESC
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            close();
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
}

// ========== SLIDER LOGIC ========== let currentPosition = 0;
let stepSize = 0;

function getSliderElements() {
    return {
        track: document.querySelector('.slider-track'),
        viewport: document.querySelector('.slider-viewport'),
        prevBtn: document.querySelector('.slider-btn.prev'),
        nextBtn: document.querySelector('.slider-btn.next')
    };
}

function calculateStepSize() {
    const { track, viewport } = getSliderElements();
    
    if (!track || !viewport) {
        console.error('Slider elements not found!');
        return 0;
    }
    
    // Ширина одного элемента + gap
    const item = track.querySelector('.slider-item');
    if (!item) return 0;
    
    const itemWidth = item.offsetWidth;
    const gap = 40; // Из CSS
    
    stepSize = itemWidth + gap;
    
    const trackWidth = track.scrollWidth;
    const viewportWidth = viewport.clientWidth;
    const maxScroll = trackWidth - viewportWidth;
    
    console.log('Slider params:', {
        itemWidth,
        stepSize,
        trackWidth,
        viewportWidth,
        maxScroll
    });
    
    return maxScroll;
}

function updateSliderPosition(newPosition) {
    const { track } = getSliderElements();
    const maxScroll = calculateStepSize();
    
    // Ограничиваем позицию
    currentPosition = Math.max(0, Math.min(newPosition, maxScroll));
    
    // Применяем сдвиг
    track.style.transform = `translateX(-${currentPosition}px)`;
    
    // Обновляем кнопки
    updateButtonStates();
    
    console.log('Position:', currentPosition, '/', maxScroll);
}

function updateButtonStates() {
    const { prevBtn, nextBtn } = getSliderElements();
    const maxScroll = calculateStepSize();
    
    if (!prevBtn || !nextBtn) return;
    
    // Отключаем prev если в начале
    prevBtn.disabled = currentPosition <= 0;
    
    // Отключаем next если в конце
    nextBtn.disabled = currentPosition >= maxScroll - 10; // -10 для допуска
}

function nextSlide() {
    console.log('Next clicked');
    const newPosition = currentPosition + stepSize;
    updateSliderPosition(newPosition);
}

function prevSlide() {
    console.log('Prev clicked');
    const newPosition = currentPosition - stepSize;
    updateSliderPosition(newPosition);
}

function handleResize() {
    calculateStepSize();
    currentPosition = 0;
    updateSliderPosition(0);
}

function initSlider() {
    console.log('=== SLIDER INIT ===');
    
    const { track, viewport, prevBtn, nextBtn } = getSliderElements();
    
    console.log('Elements:', {
        track: !!track,
        viewport: !!viewport,
        prevBtn: !!prevBtn,
        nextBtn: !!nextBtn
    });
    
    if (!track || !viewport || !prevBtn || !nextBtn) {
        console.error('❌ Some elements not found!');
        return;
    }
    
    // Вычисляем параметры
    calculateStepSize();
    
    // Начальное состояние
    updateSliderPosition(0);
    
    // Слушатели на кнопки
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    console.log('✅ Prev button listener added');
    console.log('✅ Next button listener added');
    
    // Resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(handleResize, 200);
    });
    
    console.log('✅ Slider initialized!');
}

// Запуск
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSlider);
} else {
    initSlider();
}

}