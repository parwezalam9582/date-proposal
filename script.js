function nextStep(step){

document
.querySelectorAll(".step")
.forEach(s => s.classList.remove("active"));

document
.getElementById("step"+step)
.classList.add("active");

}

function submitForm(){

let name =
document.getElementById("name").value;

let date =
document.getElementById("date").value;

let time =
document.getElementById("time").value;

let place =
document.getElementById("place").value;

let message =
document.getElementById("message").value;

emailjs.send(
"service_k0d3xpb",
"template_yh08wp5",
{
name:name,
date:date,
time:time,
place:place,
message:message
}
)
.then(function(){

nextStep(7);

})
.catch(function(error){

alert("Failed");

console.log(error);

});

}
//service_k0d3xpb
//Template ID:template_yh08wp5
//doaifpROWDM6nKK3t