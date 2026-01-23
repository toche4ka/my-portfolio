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


// 4 случайные картoчки
	
function displayRandomCards() {
	const allCards = document.querySelectorAll('.card-block .card'); // Все карточки
	const randomCards = Array.from(allCards) // Преобразуем NodeList в массив
	  .sort(() => 0.5 - Math.random()) // Перемешиваем массив
	  .slice(0, 4); // Берем первые 4 карточки
 
	// Скрываем все карточки
	allCards.forEach(card => card.style.display = 'none');
 
	// Показываем выбранные карточки
	randomCards.forEach(card => card.style.display = 'block');
 }

 displayRandomCards();
}




