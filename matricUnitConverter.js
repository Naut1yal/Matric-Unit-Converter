let length=document.getElementById("lengthResult");
let mass=document.getElementById("massResult");
let volume=document.getElementById("volumeResult");
let btn=document.getElementById("convertBtn");
let input=document.getElementById("inputValue");

btn.addEventListener("click",function()
{   let meterToFeet= input.value * 3.28084;
    let literToGallons= input.value * 0.264172;
    let kiloToPounds= input.value * 2.20462;
    let lengthValue= `${input.value} meters = ${Number(meterToFeet).toFixed(3)} feet | ${input.value} feet = ${Number(input.value / 3.28084).toFixed(3)} meters`;
    let massValue= `${input.value} kilos = ${Number(kiloToPounds).toFixed(3)} pounds | ${input.value} pounds = ${Number(input.value / 2.20462).toFixed(3)} kilos`;
    let volumeValue= `${input.value} liters = ${Number(literToGallons).toFixed(3)} gallons | ${input.value} gallons = ${Number(input.value / 0.264172).toFixed(3)} liters`;

    length.textContent=lengthValue;
    mass.textContent=massValue;
    volume.textContent=volumeValue;
});
