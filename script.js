document.addEventListener("DOMContentLoaded", () => {
    const myButton=document.querySelector('.toggle-button');
    if(myButton){
    myButton.addEventListener('click',() => {
    document.body.classList.toggle('dark-theme');
    });
}

function applyFilter() {
 const activeButton = document.querySelector(".filter-button.active");
   const currentFilter = activeButton ? activeButton.textContent.trim().toLowerCase() : "all";
   const currentCards = document.querySelectorAll(".content");
    currentCards.forEach(card => {
    const cardStatus = card.getAttribute("data-status");
    if (currentFilter === "all" || currentFilter === cardStatus) {
      card.style.setProperty('display', 'flex', 'important'); 
    } else {
     card.style.setProperty('display', 'none', 'important');
    }
  });
}
const filterButtons = document.querySelectorAll(".filter-button");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active"); 
    applyFilter();
  });
});
 
const removeButtons = document.querySelectorAll('.remove');
removeButtons.forEach(button => {
  button.addEventListener('click', (event) => {
    
   
    const cardToDelete = event.target.closest('.content');
    
    if (cardToDelete) {
     cardToDelete.remove();
    }
    
  });
});

 });