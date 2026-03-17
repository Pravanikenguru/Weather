const select = document.querySelector("select")
const para = document.getElementById("para")
const temperature = document.getElementById("temperature")
const body = document.body;
select.addEventListener("change",setweather);
temperature.addEventListener("input",setweather);

function setweather(){
    const choice = select.value;
    const temp = parseFloat(temperature.value)

    if(!choice || isNaN(temp)){
        para.textContent = "Select Weather and enter a valid Temperature";
        body.style.backgroundImage="";
        return;
    }
    if(temp<-15 || temp>55){
        para.textContent = "Temp must be between -15C to 55C";
        body.style.backgroundImage="";
        return
    }
    if(choice === "sunny"){
        if(temp>30){
            para.textContent = "Blazing Hot and Sunny";
            body.style.backgroundImage = "url('./sunny.jpg')";
        }
        else{
            para.textContent = "Blazing Hot and Sunny";
            body.style.backgroundImage = "url('./sun.jpg')";
        }
    }
    else if(choice === "rainy"){
        if(temp>15){
            para.textContent = "It Raining Heavily";
            body.style.backgroundImage = "url('./rainy.jpg')";
        }
        else{
            para.textContent = "It's Drizzling";
            body.style.backgroundImage = "url('./drizzling.jpg')";
        }
    }
    else if(choice === "winter"){
        if(temp>-15){
            para.textContent = "It's too cool";
            body.style.backgroundImage = "url('./winterr.jpg')";
        }
        else{
            para.textContent = "There is snowfall in the city";
            body.style.backgroundImage = "url('./snow.jpg')";
        }
    }
    
}