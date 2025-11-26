let memesList = [];
let count = 1; 
const cardImg = document.getElementById("cardImg");
const cardName = document.getElementById("cardName");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

// console.log(cardImg);


 function loadMemes() {
 
  fetch('https://api.imgflip.com/get_memes')
  .then(res => res.json())
  .then(data => {
   memesList = data.data.memes;
  showCard(memesList[count]);
  })
  
}

loadMemes();




nextBtn.addEventListener("click",()=>{
  count++;
  (memesList.length <= count) ? count = 0 : count;
  showCard(memesList[count])
})

prevBtn.addEventListener("click",()=>{
  count--;
  (count<0) ? count = (memesList.length) - 1 : count
  showCard(memesList[count])
})

function showCard(meme){
  console.log(meme);
  cardImg.src = meme.url;
  cardName.innerHTML = meme.name
  
}



