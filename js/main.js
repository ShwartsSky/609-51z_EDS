let buttonMenu = document.querySelector('.mobile-navigation__header-button');
let mobileNavigation = document.querySelector('.mobile-navigation');

buttonMenu.addEventListener('click', function() {mobileNavigation.classList.toggle('opened')});