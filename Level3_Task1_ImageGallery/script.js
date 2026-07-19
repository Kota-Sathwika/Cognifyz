const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openImage(src){
    lightbox.style.display="flex";
    lightboxImg.src=src;
}

function closeImage(){
    lightbox.style.display="none";
}

lightbox.addEventListener("click",function(e){

if(e.target===lightbox){
closeImage();
}

});

const images=[

"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",

"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",

"https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?w=600",

"https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600",

"https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600",

"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600"

];

let currentIndex=0;

setInterval(function(){

if(lightbox.style.display==="flex"){

currentIndex=(currentIndex+1)%images.length;

lightboxImg.src=images[currentIndex];

}

},3000);