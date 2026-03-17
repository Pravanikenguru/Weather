const select = document.querySelector("select")
const para = document.getElementById("para")

select.addEventListener("change",setweather);

function setweather(){
    const choice = select.value;
    const body = document.body;

    if(choice==="sunny")
    {
        para.textContent = "It is nice and Sunny";
        body.style.backgroundImage = 'url("./sunny.jpg")';
    }
    else if(choice === "rainy")
    {
        para.textContent = "It's rainy so carry a umbrella";
        body.style.backgroundImage = 'url("./rainy.jpg")';
    }
    else if(choice === "winter")
    {
        para.textContent = "The Snow is Coming Down";
        body.style.backgroundImage = 'url("snow.jpg")';
    }
    else{
        para.textContent="";
        body.style.backgroundImage="";
    }
}