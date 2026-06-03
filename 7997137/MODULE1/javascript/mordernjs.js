const eventInfo=
{
name:"Music Fest",
date:"20-Jun-2026",
location:"Hyderabad"
};

const
{
name,
date,
location
}
=eventInfo;

console.log(name);

function greet(user="Guest")
{
console.log(user);
}

let events=
["Music","Workshop"];

let copiedEvents=
[...events];

console.log(copiedEvents);