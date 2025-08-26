const bar =document.getElementById("bar");
const nav =document.getElementById("navbar");
const mob =document.getElementById("mobile");
const close =document.getElementById("close");
if(bar){
    bar.addEventListener("click",()=>{
        nav.classList.add("active");
        mob.classList.add("hide");
    })
}   
if(close){
    close.addEventListener("click",()=>{
        nav.classList.remove("active");
        mob.classList.remove("hide");
       
    })
}
var mainImage = document.getElementById("mainimg");
var smallImages = document.getElementsByClassName("small-img");
smallImages[0].addEventListener("click", function() {
  mainImage.src = smallImages[0].src;
});
smallImages[1].addEventListener("click", function() {
  mainImage.src = smallImages[1].src;
});
smallImages[2].addEventListener("click", function() {
  mainImage.src = smallImages[2].src;
});
smallImages[3].addEventListener("click", function() {
  mainImage.src = smallImages[3].src;
})
