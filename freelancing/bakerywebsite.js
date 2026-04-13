let slider=document.getElementById('slider');
let dots=document.querySelectorAll('.dot');
let index=0;

function updateSlider(){
slider.style.transform=`translateX(-${index*100}%)`;
dots.forEach(d=>d.classList.remove('active'));
dots[index].classList.add('active');
}

function goToSlide(i){index=i;updateSlider();}

setInterval(()=>{index=(index+1)%3;updateSlider();},3000);

function searchProducts(){
let input=document.getElementById('searchInput').value.toLowerCase();
let cards=document.querySelectorAll('.card');

if(input.length>0) document.body.classList.add('searching');
else document.body.classList.remove('searching');

cards.forEach(card=>{
let text=card.innerText.toLowerCase();
card.style.display=text.includes(input)?'block':'none';
});
}

function goHome(){
let input=document.getElementById('searchInput');
let cards=document.querySelectorAll('.card');

input.value='';
document.body.classList.remove('searching');
cards.forEach(c=>c.style.display='block');
window.scrollTo({top:0,behavior:'smooth'});
}

function sendMessage(){alert('Message sent!');}