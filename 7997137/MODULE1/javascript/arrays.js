let events=[];

events.push("Music Event");
events.push("Workshop on Baking");
events.push("Music Night");

let music=
events.filter(event=>
event.includes("Music"));

console.log(music);

let cards=
events.map(event=>
`Event Card : ${event}`);

console.log(cards);