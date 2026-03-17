function raisePrompt(){
    const input = prompt("Enter Climate and Temperature")
    if (!input ||  !input.includes(",")){
        console.log("Invalid Input");
        return
    }
    console.log(input);
    const arr = input.split(",");
    console.log(arr);
    const climate = arr[0].trim();
    const temp = parseFloat(arr[1].trim());
    if(isNaN(temp) || temp <-15 || temp>55){
        alert("Invalid Temperature");
    }
    const image = changeBackground(climate,temp);
    document.body.style.backgroundImage = `url(${image})`
}
function changeBackground(climate,temp){
    climate = climate.toLowerCase();
    if(climate.includes("sun"))
    {
        if(temp>35)
            return "https://tse4.mm.bing.net/th?id=OIP.muSVZhfL73FEU8o-HcNqVwHaEK&pid=Api&P=0&h=180https://wallpaperaccess.com/full/1249799.jpg"
        else
        return "https://wallpaperaccess.com/full/340778.jpg"
    }
}
function changeBackground(climate,temp){
    climate = climate.toLowerCase();
    if (climate.includes("rain"))
    {
        if(temp>35)
            return "https://tse3.mm.bing.net/th?id=OIP.jBrg5h7pqQVPZ2GETEf-SwHaEK&pid=Api&P=0&h=180.jpg"
        else
        return "https://tse1.mm.bing.net/th?id=OIP.3adlC1kNvmqbPh4DAnpV8gHaEK&pid=Api&P=0&h=180.jpg"
    }
}
raisePrompt();