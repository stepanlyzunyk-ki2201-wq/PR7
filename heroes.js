
const header = document.querySelector('header');
const section = document.querySelector('section');

const requestURL = 'https://semegenkep.github.io/json/example.json';
const request = new XMLHttpRequest();
request.open('GET', requestURL);
request.responseType = 'json';
request.send();

request.onload = function() {
    const superHeroes = request.response;
    populateHeader(superHeroes);
    showHeroes(superHeroes);
};

function populateHeader(obj){
    const h1 = document.createElement('h1');
    h1.textContent = obj.squadName;
    header.appendChild(h1);

    const p = document.createElement('p');
    p.textContent = `Hometown: ${obj.homeTown} | Formed: ${obj.formed}`;
    header.appendChild(p);
}

function showHeroes(obj){
    const heroes = obj.members;

    heroes.forEach(hero => {
        const card = document.createElement('article');

        const h2 = document.createElement('h2');
        h2.textContent = hero.name;

        const p1 = document.createElement('p');
        p1.textContent = `Secret identity: ${hero.secretIdentity}`;

        const p2 = document.createElement('p');
        p2.textContent = `Age: ${hero.age}`;

        const p3 = document.createElement('p');
        p3.textContent = 'Superpowers:';

        const ul = document.createElement('ul');
        hero.powers.forEach(power => {
            const li = document.createElement('li');
            li.textContent = power;
            ul.appendChild(li);
        });

        card.appendChild(h2);
        card.appendChild(p1);
        card.appendChild(p2);
        card.appendChild(p3);
        card.appendChild(ul);

        section.appendChild(card);
    });
}
