const events = [

{name:"Music Fest", seats:20, upcoming:true},

{name:"Old Event", seats:30, upcoming:false},

{name:"Workshop", seats:0, upcoming:true}

];

events.forEach(event=>{

if(event.upcoming && event.seats>0)
{
let li=document.createElement("li");
li.textContent=event.name;
document.getElementById("events").appendChild(li);
}

});

try
{
let seats=5;

if(seats<=0)
throw "No Seats Available";

console.log("Registration Success");

}
catch(error)
{
console.log(error);
}