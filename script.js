var result = document.getElementsByClassName("result")[0];
function calculate() {
  a = document.getElementById("dob").value;
  b = document.getElementById("today").value;
  a = a.split("-");
  b = b.split("-");
  var year = parseInt(b[0]) - parseInt(a[0]);
  var month = parseInt(b[1]) - parseInt(a[1]);
  var day = parseInt(b[2]) - parseInt(a[2]);
  if (day < 0) {
    day += 31;
    month -= 1;
  }
  if (month < 0) {
    month += 12;
    year -= 1;
  }
  if (year < 0) {
    year = 0;
  }
  result.innerText = year + " years, " + month + " months, " + day + " days ";
}
function reset(){
  a = document.getElementById("dob");
  b = document.getElementById("today"); 
  result.innerHTML = "";
  a.value = "";
  b.value = "";
}
