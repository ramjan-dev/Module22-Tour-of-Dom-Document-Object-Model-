//console.log('append file connected')

// 1. parent node n
const mainContainer = document.getElementById('main-container');

// 2. CREATE CHILD NODE 
const placesSection = document.createElement("section");

// 3. crate h1 
const h1 = document.createElement('h1');
h1.innerText = 'Places I want to visit';
placesSection.appendChild(h1);

const ul = document.createAttribute('ui');
const il1 = document.createElement('li')
li1.innerText = 'bandorbon ';

ul.appendChild(li1);

const li2 = document.createElement(' li');
li2.innerText = 'Sundorbon';

ul.appendChild(li2)

placesSection.appendChild(ul);

// 4. append placesSection to the mainContainer
mainContainer.appendChild(placesSection);





//--------------------


// easier to create Html

const booksSection = document.createElement('section');

booksSection.innerHTML = `<h1>Books I need to read</h1>

<ul>

<li>Physics </li>
<li>Chemistry </li>


</ul>

`

mainContainer.appendChild(booksSection)

