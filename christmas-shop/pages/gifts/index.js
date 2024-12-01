window.onload = function() {
	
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
		
	}
	