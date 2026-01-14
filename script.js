console.log("Welcome to spotify");

// Intitialize the Variable 

let songIndex = 0;
let audioElement = new Audio('हंस_पे_सवार_होकर_आ_जा_मोरी_मैंइया_.mpeg');

let masterPlay = document.getElementById('masterPlay');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));


let songs = [
    {songName: "हंस_पे_सवार_होकर_आ_जा_मोरी_मैंइया_.mpeg", filePath: "songs/1.mpeg", coverPath: "cover1.jpg.jpg"},
     {songName: "Aaj_Unse_Milna_Hai_Full_Song.mpeg", filePath: "songs/2.mpeg", coverPath: "cover2.jpg.jpg"},
      {songName: "Pardesi_Pardesi_Udit_Narayan.mpeg", filePath: "songs/3.mpeg", coverPath: "cover3.jpg.jpg"},
     {songName: "Chalte_Chalte_Full_Song.mpeg", filePath: "songs/4.mpeg", coverPath: "cover4.jpg.jpg"},
      {songName: "Pawan_Singh_Rajaji_Ke_Dilwa.mpeg", filePath: "songs/5.mpeg", coverPath: "cover5.jpg.jpg"},
       {songName: "Awara_Sab_song", filePath: "songs/6.mpeg", coverPath: "cover1.jpg"}
]

songItems.forEach((element, i)=>{
  element.getElementsByTagName("img")[0].src = songs[i].coverPath;
  element.getElementsByClassName("songName")[0].innerText = songs[i].songName;

})
   


 // audioElement.play();

// Handle play/pause click 
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove( 'fa-play-circle');
        masterPlay.classList.add( 'fa-pause-circle');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove( 'fa-pause-circle');
        masterPlay.classList.add( 'fa-play-circle');
        gif.style.opacity = 0;
    }
})
// Listen to  Events
audioElement.addEventListener('timeupdate', ()=>{
   ;

   // Update Seekbar
   progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
    myProgressbar.value = progress;
})

myProgressbar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressbar.value * audioElement.duration/100;
})

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle')
    })   

}
 Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{
     makeAllPlays();
     songIndex = parseInt(e.target.id);
     e.target.classList.remove('fa-play-circle');
     e.target.classList.add('fa-pause-circle');
     audioElement.src = `songs/${songIndex + 1}.mp3`;
      masterSongName.innerText = songs[songIndex].songName;
     audioElement.currentTime = 0;
     audioElement.play();
     gif.style.opacity = 1;
     masterPlay.classList.remove( 'fa-play-circle');
     masterPlay.classList.add( 'fa-pause-circle');
    })
})

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex >= songs.length - 1){
        songIndex = 0
    }
    else{
        songIndex += 1;
    }
    audioElement.src = `songs/${songIndex + 1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove( 'fa-play-circle');
    masterPlay.classList.add( 'fa-pause-circle');

})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = `songs/${songIndex + 1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove( 'fa-play-circle');
    masterPlay.classList.add( 'fa-pause-circle');

})