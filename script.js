let images=[


"image/image1.jpeg",
"image/image2.jpeg",
"image/image3.jpeg",
"image/image4.jpeg",
"image/image5.jpeg",
"image/image6.jpeg"
];

let current=0;

function openLightbox(index){

current=index;

document.getElementById("lightbox").style.display="flex";

document.getElementById("lightbox-img").src=images[current];

}

function closeLightbox(){

document.getElementById("lightbox").style.display="none";

}

function nextImage(){

current++;

if(current>=images.length){

current=0;

}

document.getElementById("lightbox-img").src=images[current];

}

function prevImage(){

current--;

if(current<0){

current=images.length-1;

}

document.getElementById("lightbox-img").src=images[current];

}
function showCategory(category){

let imgs=document.querySelectorAll(".gallery img");

imgs.forEach(function(img){

if(category=="all"){
img.style.display="block";
}
else if(img.classList.contains(category)){
img.style.display="block";
}
else{
img.style.display="none";
}

});

}