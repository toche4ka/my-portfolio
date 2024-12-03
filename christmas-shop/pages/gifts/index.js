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
		

		// ТЕГИ
		const addTagsClickHandler = () => {
			document.querySelector('.achieve_blok').addEventListener('click', (e) => {
				 if (e.target.classList.contains('btn')) {  
					  let clickedTag = e.target;
					  removeSelectedTags();
					  selectClickedTag(clickedTag);
					  if (clickedTag.innerText === 'All') {
						  showAllStrategies();
					  } else {
						  filterStrategyBySelectedTag(clickedTag.innerText);
					  }
				 }
			});
	  }
  
	  addTagsClickHandler();
  
  
	  // удаляем подсвечивание тегов
	  const removeSelectedTags = () => {
		  let tags = document.querySelectorAll('.achieve_blok .btn');
		  tags.forEach(tag => {
			  tag.classList.remove('text_btn_colored');
			  tag.classList.add('btn');
		  });
	  }
  
	  // добавляем подсвечивание тегов
	  const selectClickedTag = (clickedTag) => {
		  clickedTag.classList.add('text_btn_colored');
		  clickedTag.classList.remove('text_btn');
		  }
  
  
		  const showAllStrategies = () => {
			  let strategies = document.querySelectorAll('.card_block .card');
		  
			  strategies.forEach(strategy => {
					  strategy.classList.remove('card_hidden');
			 });
	  }
	  
  
	  const filterStrategyBySelectedTag = (selectedTag) => {
		  let strategies = document.querySelectorAll('.card-block .card');
		  
		  strategies.forEach(strategy => {
				// Проверяем, есть ли тег, который соответствует выбранному
				const matchesTag = Array.from(strategy.querySelectorAll('.btn'))
					 .some(tag => tag.innerText.trim().toLowerCase() === selectedTag.trim().toLowerCase());
	 
				// Показываем или скрываем карточку
				if (matchesTag) {
					 strategy.classList.remove('card_hidden');
				} else {
					 strategy.classList.add('card_hidden');
				}
		  });
  
	 };
	}
	