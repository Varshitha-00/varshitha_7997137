document
.getElementById("form")

.addEventListener("submit",

function(event)
{

event.preventDefault();

const form=
event.target;

let name=
form.elements["name"].value;

let email=
form.elements["email"].value;

if(name===""||email==="")
{
document
.getElementById("error")
.innerHTML=
"Fill all fields";
return;
}

alert("Submitted");

});