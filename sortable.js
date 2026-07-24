const url = "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json";

let heroes = [];
let fheroes = [];
let sortColumn = 1;
let asc = true;

fetch(url)
.then(function(res){
    return res.json()
})
.then(data => {
    heroes = data;
    fheroes = heroes;
    render();
});

const columns = [
["Icon",h=>`<img src="${h.images.xs}">`],
["Name",h=>h.name],
["Full Name",h=>h.biography.fullName],
["Intelligence",h=>h.powerstats.intelligence],
["Strength",h=>h.powerstats.strength],
["Speed",h=>h.powerstats.speed],
["Durability",h=>h.powerstats.durability],
["Power",h=>h.powerstats.power],
["Combat",h=>h.powerstats.combat],
["Race",h=>h.appearance.race],
["Gender",h=>h.appearance.gender],
["Height",h=>h.appearance.height[1]],
["Weight",h=>h.appearance.weight[1]],
["Birth",h=>h.biography.placeOfBirth],
["Alignment",h=>h.biography.alignment]
];


function render(){

const size=document.getElementById("pageSize").value;

const head=document.getElementById("head");
head.innerHTML="<tr>"+columns.map(c=>`<th>${c[0]}</th>`).join("")+"</tr>";

const body=document.getElementById("body");

let list=[...fheroes];

list.sort((a,b)=>{
let x=a.name;
let y=b.name;
return asc?x.localeCompare(y):y.localeCompare(x);
});

if(size!="all") list=list.slice(0,+size);

body.innerHTML=list.map(h=>`
<tr>
${columns.map(c=>`<td>${c[1](h)||""}</td>`).join("")}
</tr>
`).join("");
}


document.getElementById("search").oninput=e=>{
const t=e.target.value.toLowerCase();

fheroes=heroes.filter(h=>
h.name.toLowerCase().includes(t)
);

render();
};
document.getElementById("pageSize").onchange=render;


head.querySelectorAll("th").forEach((th,i)=>{
th.onclick=()=>{
sortColumn=i;
asc=!asc;
};
});

list.sort((a,b)=>{
let x=columns[sortColumn][1](a);
let y=columns[sortColumn][1](b);

x=(x||"").toString();
y=(y||"").toString();

let nx=parseFloat(x);
let ny=parseFloat(y);

if(!isNaN(nx)&&!isNaN(ny))
    return asc?nx-ny:ny-nx;

return asc?x.localeCompare(y):y.localeCompare(x);
});
