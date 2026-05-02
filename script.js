//////////////////////////////////////
// DESTINATIONS DATA
//////////////////////////////////////

const destinations = [

{
name:"Shillong",
image:"https://images.unsplash.com/photo-1598091383021-15ddea10925d",
description:"Scotland of the East with lakes waterfalls and valleys.",
season:"October to April",
budget:"4500",
stay:"Hostel ₹500/night",
food:"₹300 per day",
route:"Guwahati to Shillong shared taxi",
places:[
"Umiam Lake",
"Laitlum Canyon",
"Elephant Falls",
"Dawki",
"Cherrapunji"
],
foods:[
"Jadoh",
"Momos",
"Local Khasi Food"
]
},

{
name:"Goa",
image:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
description:"Beaches nightlife forts water sports.",
season:"November to February",
budget:"7000",
stay:"₹800 hostels",
food:"₹500 per day",
route:"Train or flight",
places:[
"Baga",
"Anjuna",
"Dudhsagar",
"Chapora Fort"
],
foods:[
"Seafood",
"Goan Curry",
"Bebinca"
]
},

{
name:"Kashmir",
image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
description:"Snow mountains valleys lakes.",
season:"March to June",
budget:"9000",
stay:"₹1000 hotels",
food:"₹500 per day",
route:"Srinagar airport",
places:[
"Gulmarg",
"Pahalgam",
"Dal Lake"
],
foods:[
"Wazwan",
"Kahwa"
]
},

{
name:"Darjeeling",
image:"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
description:"Tea gardens toy train mountain views.",
season:"Oct-May",
budget:"5000",
stay:"₹700",
food:"₹300",
route:"NJP to Darjeeling",
places:[
"Tiger Hill",
"Peace Pagoda",
"Tea Garden"
],
foods:[
"Thukpa",
"Momos"
]
},

{
name:"Tawang",
image:"https://images.unsplash.com/photo-1469474968028-56623f02e42e",
description:"Snow peaks monasteries adventure.",
season:"Apr-Oct",
budget:"6500",
stay:"₹900",
food:"₹350",
route:"Guwahati to Tawang",
places:[
"Sela Pass",
"Madhuri Lake",
"Tawang Monastery"
],
foods:[
"Monpa Cuisine"
]
}

];


//////////////////////////////////////
// SEARCH
//////////////////////////////////////

const searchBtn=
document.getElementById(
"searchBtn"
);

if(searchBtn){

searchBtn.addEventListener(
"click",
searchPlace
);

}

document
.getElementById(
"searchInput"
)
.addEventListener(
"keypress",
function(e){

if(
e.key==="Enter"
){
searchPlace();
}

}
);


function searchPlace(){

let q=
document
.getElementById(
"searchInput"
)
.value
.trim()
.toLowerCase();

if(!q){
alert(
"Enter destination name"
);
return;
}

let found=
destinations.find(
p=>
p.name
.toLowerCase()
.includes(q)
);


if(found){

openPlace(
found.name
);

}
else{

alert(
"Not found. Try Shillong Goa Kashmir"
);

}

}




//////////////////////////////////////
// MODAL PLACE OPEN
//////////////////////////////////////

let currentPlace=null;


function openPlace(name){

let d=
destinations.find(
x=>x.name===name
);

if(!d) return;

currentPlace=d;

document
.getElementById(
"placeModal"
)
.style.display="block";


document
.getElementById(
"placeTitle"
)
innerText=d.name;

document
.getElementById(
"placeImage"
).src=d.image;


showTab(
"overview"
);

}




function closeModal(){

document
.getElementById(
"placeModal"
)
.style.display="none";

}



window.onclick=
function(e){

let modal=
document.getElementById(
"placeModal"
);

if(
e.target===modal
){
closeModal();
}

}




//////////////////////////////////////
// TABS
//////////////////////////////////////

function showTab(tab){

if(!currentPlace) return;

let p=currentPlace;

let html="";


if(tab==="overview"){

html=`

<h2>About</h2>

<p>
${p.description}
</p>

<br>

Best Season:
${p.season}

<br><br>

Budget:
₹${p.budget}

`;

}



if(tab==="places"){

html=`

<h2>Top Places</h2>

<ul>

${p.places.map(
x=>`<li>${x}</li>`
).join("")}

</ul>

`;

}



if(tab==="budgettab"){

html=`

<h2>Budget Plan</h2>

Stay:
${p.stay}

<br><br>

Food:
${p.food}

<br><br>

Transport:
Local shared transport available

<br><br>

Estimated:
₹${p.budget}

`;

}



if(tab==="food"){

html=`

<h2>Foods To Try</h2>

<ul>

${p.foods.map(
x=>`<li>${x}</li>`
).join("")
}

</ul>

`;

}



if(tab==="route"){

html=`

<h2>Route</h2>

${p.route}

<br><br>

Day 1:
Arrival

<br>

Day 2:
Sightseeing

<br>

Day 3:
Return

`;

}



document
.getElementById(
"tabContent"
).innerHTML=html;


highlightTab();

}




function highlightTab(){

document
.querySelectorAll(
".tabs button"
)
.forEach(
b=>{

b.onclick=function(){

document
.querySelectorAll(
".tabs button"
)
.forEach(
x=>{
x.style.background=
"#dbeafe";
x.style.color=
"#111";
}
);

this.style.background=
"#2563eb";

this.style.color=
"white";

};

});

}



//////////////////////////////////////
// AI PLANNER
//////////////////////////////////////

function generatePlan(){

let plans=[

`
<h2>🎒 Backpack Plan</h2>

Day1 Local Tour

<br>

Day2 Main Sightseeing

<br>

Day3 Hidden Gems

<hr>

Stay ₹1200

<br>

Food ₹900

<br>

Transport ₹1500

<br>

Total ₹3900
`,



`
<h2>💕 Couple Plan</h2>

3 Nights

<br>

Hotel ₹3000

<br>

Food ₹2000

<br>

Travel ₹2500

<br>

Total ₹7500
`,



`
<h2>👨‍👩‍👦 Family Plan</h2>

4 Day Package

<br>

Stay ₹3500

<br>

Food ₹2500

<br>

Travel ₹3000

<br>

Total ₹9000
`

];


let plan=
plans[
Math.floor(
Math.random()
*plans.length
)
];


document
.getElementById(
"tripResult"
).innerHTML=plan;

}



//////////////////////////////////////
// DARK MODE
//////////////////////////////////////

document
.getElementById(
"themeToggle"
)
.addEventListener(
"click",
function(){

document.body
.classList.toggle(
"dark"
);

}
);




//////////////////////////////////////
// HERO TEXT ROTATION
//////////////////////////////////////

let placesHero=[
"Shillong",
"Goa",
"Kashmir",
"Tawang"
];

let i=0;

setInterval(()=>{

let p=
document.querySelector(
".hero p"
);

if(p){

p.innerText=
"Explore "+
placesHero[i]+
" with AI trip planner";

i++;

if(
i>=placesHero.length
){
i=0;
}

}

},5000);




//////////////////////////////////////
// FLOATING CHATBOT
//////////////////////////////////////

document
.querySelector(
".chatbot"
)
.addEventListener(
"click",
function(){

let q=
prompt(
"Ask Travel AI"
);

if(!q) return;

if(
q.toLowerCase()
.includes("cheap")
){
alert(
"Try Shillong under ₹4500"
)
}

else if(
q.toLowerCase()
.includes("goa")
){
alert(
"Goa 4 day trip approx ₹7000"
)
}

else{
alert(
"AI suggests Meghalaya backpack trip"
)
}

}
);




//////////////////////////////////////
// ESC CLOSE
//////////////////////////////////////

document
.addEventListener(
"keydown",
function(e){

if(
e.key==="Escape"
){
closeModal();
}

}
);




//////////////////////////////////////
// SIMPLE REVEAL
//////////////////////////////////////

window.addEventListener(
"scroll",
()=>{

document
.querySelectorAll(
".place-card,.budget-card,.blog-card"
)
.forEach(
card=>{

let top=
card
.getBoundingClientRect()
.top;

if(top<700){

card.style.opacity=1;

card.style.transform=
"translateY(0)";

}

})

}
);



console.log(
"India Explorer Ready"
);