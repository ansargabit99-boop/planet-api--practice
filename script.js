// Select all planet elements
const Mercury = document.querySelector('.mercury')
const Venus = document.querySelector('.venus')
const Earth = document.querySelector('.earth')
const Mars = document.querySelector('.mars')
const Jupiter = document.querySelector('.jupiter')
const Saturn = document.querySelector('.saturn')
const Uranus = document.querySelector('.uranus')
const Neptune = document.querySelector('.neptune')

// Generic function to load planet data
function loadPlanet(planetElement, index) {
    planetElement.addEventListener('click', async () => {
        const response = await fetch('data.json');
        const data = await response.json();

        // Main HTML
        let html = `
            <div>
                <img class="planet-img" src="${data[index].image}" alt="${data[index].name}">
            </div>
            <div class="planeet-info">
                <h1>${data[index].name}</h1>
                <p class="overview">${data[index].overview}</p>
                <p style="color: grey;">Source: <span style="color: antiquewhite;">Wikipedia</span></p>
                <br>
                <div class="info-cont">
                    <div class="button1">
                        <p>01</p>
                        <p>OVERVIEW</p>
                    </div>
                    <div class="button2">
                        <p>02</p>
                        <p>INTERNAL STRUCTURE</p>
                    </div>
                    <div class="button3">
                        <p>03</p>
                        <p>SURFACE GEOLOGY</p>
                    </div>
                </div>
            </div>
        `;

        // Planet numeric info
        let info = `
            <div>
                <p>Rotation time</p>
                <p class="days">${data[index].rotation}</p>
            </div>
            <div>
                <p>Revolution time</p>
                <p class="days">${data[index].revolution}</p>
            </div>
            <div>
                <p>Radius</p>
                <p class="days">${data[index].radius}</p>
            </div>
            <div>
                <p>Average Temperature</p>
                <p class="days">${data[index].avgTemp}</p>
            </div>
        `;

        document.querySelector('main').innerHTML = html;
        document.querySelector('.planet-info').innerHTML = info;
    });
}

// Initialize all planets
loadPlanet(Mercury, 0);
loadPlanet(Venus, 1);
loadPlanet(Earth, 2);
loadPlanet(Mars, 3);
loadPlanet(Jupiter, 4);
loadPlanet(Saturn, 5);
loadPlanet(Uranus, 6);
loadPlanet(Neptune, 7);