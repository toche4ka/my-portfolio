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
        // openModal(giftData); // Пока закомментируем, функции еще нет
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

	
}