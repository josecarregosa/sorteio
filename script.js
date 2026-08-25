const sideMenu = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const menuLinks = document.querySelectorAll('.menu-link, .bottom-link');

function showMenu(){
  sideMenu.classList.add('open');
  menuOverlay.classList.add('active');
  document.body.classList.add('menu-open');
  sideMenu.setAttribute('aria-hidden','false');
}

function hideMenu(){
  sideMenu.classList.remove('open');
  menuOverlay.classList.remove('active');
  document.body.classList.remove('menu-open');
  sideMenu.setAttribute('aria-hidden','true');
}

openMenu.addEventListener('click',showMenu);
closeMenu.addEventListener('click',hideMenu);
menuOverlay.addEventListener('click',hideMenu);

document.addEventListener('keydown',(event)=>{
  if(event.key === 'Escape') hideMenu();
});

menuLinks.forEach(link=>{
  link.addEventListener('click',hideMenu);
});
