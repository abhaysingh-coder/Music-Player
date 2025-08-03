// alert('linked')


// button.classList.remove("fa-pause");
// button.classList.add('fa-play');  
// button.classList.replace('fa-pause','fa-play')


const audio=document.getElementById('audio')
const button=document.getElementById('button')
let title=document.getElementById('title')

const arr=[
     {'title':'This is Song 1','song':'song1.mp3','img':'img1.jpg'},
     {'title':'This is Song 2','song':'song2.mp3','img':'img2.webp'},
     {'title':'This is Song 3','song':'song3.mp3','img':'img3.jpg'}
]

let a=0

audio.src=`Music/${arr[a].song}`
title.innerHTML=`${arr[a].title}`

function clic(){
     if(audio.paused){
          audio.play();
          button.classList.replace('fa-play','fa-pause')
          if(audio.duration>100){
               setInterval(net,(audio.duration)*1000)
          }   
     }
     else{
          audio.pause();
          button.classList.replace('fa-pause','fa-play')
     }
}

function net(){
     a++
     if (a>(arr.length-1)){
          a=0
     }
     title.innerHTML=`${arr[a].title}`
     img.style.backgroundImage=`url(Images/${arr[a].img})`
     if (audio.paused){
          audio.src=`Music/${arr[a].song}`
          button.classList.replace('fa-pause','fa-play')
     }else{
          audio.src=`Music/${arr[a].song}`
          audio.play();
     }
}

function pre(){
     a--
     if (a<0){
          a=arr.length-1
     }
     title.innerHTML=`${arr[a].title}`
     img.style.backgroundImage=`url(Images/${arr[a].img})`
     if (audio.paused){
          audio.src=`Music/${arr[a].song}`
          button.classList.replace('fa-pause','fa-play')
     }else{
          audio.src=`Music/${arr[a].song}`
          audio.play();
     }  
}

if(audio.duration>100){
     setInterval(net,audio.duration)
}