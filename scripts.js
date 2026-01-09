function lengthConverter(valNum) {
  document.getElementById("outputInches").innerHTML = valNum * 39.3701;
}

function WeightConverter(valNum) {
  document.getElementById("outputPounds").innerHTML = valNum * 2.205;
}

function lengthConverterKM(valNum) {
  document.getElementById("outputMiles").innerHTML = valNum / 1.609344;
}

function liquidConverter(valNum) {
  document.getElementById("outputGallon").innerHTML = valNum / 3.78541178;
}

function tempConverter(valNum) {
  document.getElementById("outputFahrenheit").innerHTML = valNum * (9/5) + 32;
}