 let button = document.getElementById("btn");
 let text = document.getElementById("ColorText");

  button.addEventListener("click",() => {
   const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = randomColor;
    text.innerText = "color:" +randomColor;

 });