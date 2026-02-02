const cl=console.log;

let allTabHeading=[...document.querySelectorAll('.tab-heading li')]

function onTabHeadingClick(eve){
    let activeLi=document.querySelector('.tab-heading .active')
    activeLi.classList.remove('active')
    eve.target.classList.add('active')

    let cardId=eve.target.getAttribute('data-id')
    let getActiveCard=document.querySelector('.tab-cards .card.active')
    getActiveCard.classList.remove('active')
    document.getElementById(cardId).classList.add('active')

}

allTabHeading.forEach((li)=>{
    li.addEventListener('click',onTabHeadingClick)
})