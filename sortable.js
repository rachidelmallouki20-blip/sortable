const tbody = document.querySelector("#heroes-table tbody");

let heroes = [];
let filteredHeroes = [];

let currentPage = 1;
let rowsPerPage = 20;

let sortColumn = "name";
let sortOrder = "asc";

function loadHeroes() {

    fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            heroes = data;
            filteredHeroes = data;
            displayHeroes();
        })
}
function displayHeroes() {
    tbody.innerHTML = "";
    let heroesToShow = paginateHeroes();


    for (let i = 0; i < heroesToShow.length; i++) {

        let hero = heroesToShow[i];

        let row = document.createElement("tr");


        row.innerHTML = `
            <td>
                <img src="${hero.images.xs}" alt="${hero.name}">
            </td>
            <td>${hero.name || ""}</td>
            <td>${hero.biography.fullName || ""}</td>
            <td>
                Intelligence: ${hero.powerstats.intelligence || ""}<br>
                Strength: ${hero.powerstats.strength || ""}<br>
                Speed: ${hero.powerstats.speed || ""}<br>
                Durability: ${hero.powerstats.durability || ""}<br>
                Power: ${hero.powerstats.power || ""}<br>
                Combat: ${hero.powerstats.combat || ""}
            </td>
            <td>${hero.appearance.race || ""}</td>
            <td>${hero.appearance.gender || ""}</td>
            <td>${hero.appearance.height[1] || ""}</td>
            <td>${hero.appearance.weight[1] || ""}</td>
            <td>${hero.biography.placeOfBirth || ""}</td>
            <td>${hero.biography.alignment || ""}</td>
        `;


        tbody.appendChild(row);

    }

}




const searchInput = document.getElementById("search");

function searchHeroes() {

    let text = searchInput.value.toLowerCase();


    filteredHeroes = heroes.filter(function (hero) {

        return hero.name.toLowerCase().includes(text);

    });


    currentPage = 1;


    displayHeroes();

}
searchInput.addEventListener("input", searchHeroes);


const pageSize = document.getElementById("page-size");


function changePageSize() {


    if (pageSize.value === "all") {

        rowsPerPage = filteredHeroes.length;

    }

    else {

        rowsPerPage = Number(pageSize.value);

    }


    currentPage = 1;


    displayHeroes();

}


pageSize.addEventListener("change", changePageSize);



function paginateHeroes() {


    let start = (currentPage - 1) * rowsPerPage;

    let end = start + rowsPerPage;


    return filteredHeroes.slice(start, end);

}

function getValue(hero, column) {


    if (column === "name") {
        return hero.name || "";
    }


    if (column === "fullName") {
        return hero.biography.fullName || "";
    }


    if (column === "race") {
        return hero.appearance.race || "";
    }


    if (column === "gender") {
        return hero.appearance.gender || "";
    }


    if (column === "height") {
        return hero.appearance.height[1] || "";
    }


    if (column === "weight") {
        return hero.appearance.weight[1] || "";
    }


    if (column === "placeOfBirth") {
        return hero.biography.placeOfBirth || "";
    }


    if (column === "alignment") {
        return hero.biography.alignment || "";
    }


    if (column === "power") {
        return hero.powerstats.power || "";
    }
    return "";

}
function sortHeroes(column) {
    if (sortColumn === column) {

        if (sortOrder === "asc") {

            sortOrder = "desc";

        }
        else {
            sortOrder = "asc";
        }

    }
    else {
        sortColumn = column;
        sortOrder = "asc";

    }



    filteredHeroes.sort(function (a, b) {

        let valueA = getValue(a, column);

        let valueB = getValue(b, column);
        if (valueA === "") {

            return 1;

        }

        if (valueB === "") {

            return -1;

        }
        let numberA = parseFloat(valueA);

        let numberB = parseFloat(valueB);

        if (!isNaN(numberA) && !isNaN(numberB)) {


            if (sortOrder === "asc") {

                return numberA - numberB;

            }

            else {

                return numberB - numberA;
            }
        }
        valueA = valueA.toString().toLowerCase();

        valueB = valueB.toString().toLowerCase();
        if (sortOrder === "asc") {

            return valueA.localeCompare(valueB);

        }

        else {

            return valueB.localeCompare(valueA);

        }
    });
    currentPage = 1;
    displayHeroes();

}
const headers = document.querySelectorAll("#heroes-table th");

for (let i = 0; i < headers.length; i++) {

    headers[i].addEventListener("click", function () {

        let column = this.dataset.column;

        if (column) {
            sortHeroes(column);
        }
    });
}
loadHeroes();