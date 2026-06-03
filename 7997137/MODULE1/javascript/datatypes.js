const eventName = "Music Festival";
const eventDate = "15-June-2026";

let seats = 52;

seats++;

let info =
`Event : ${eventName}
Date : ${eventDate}
Seats : ${seats}`;

document.getElementById("output").innerText = info;