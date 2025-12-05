const url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single";
const jokesText = document.querySelector(".jokes");
const button = document.querySelector(".btn")
const getJokes= ()=>{
       fetch(url)
       .then((response) =>{
        return response.json();
       })
       .then((data)=>{
         jokesText.textContent = data.joke    
       })
}
button.addEventListener("click",getJokes)