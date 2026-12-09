import imagePlaceholder from '../images/placeholder.png';

class PokemonAPI extends HTMLElement {
    pokemonCount = 0;
    pokemonCountRequest;

    connectedCallback() {
        this.render();
        let panelMode = 'shown';
        try {
            panelMode = localStorage.getItem('pokemon-api-panel-mode');
        } catch (error) {
            console.warn('The panel preference could not be recovered.');
        }
        if (panelMode === 'shown') {
            this.removeAttribute('disabled');
        } else if (panelMode === 'hidden') {
            this.setAttribute('disabled', '');
        } else {
            panelMode = 'shown';
            console.warn('Invalid panel mode.');
        }

        this.pokemonCountRequest = this.loadPokemonCount();
        this.updateVisibility();
        this.attachEventListeners();
    }

    render() {
        const heading = document.createElement('h2');
        heading.textContent = 'Random Pokemon Generator'

        const image = document.createElement('img');
        image.id = 'pokemon-image';
        image.width = 300;

        const name = document.createElement('h3');
        name.id = 'name';
        name.textContent = 'Who\'s that pokemon?';

        const random = document.createElement('button');
        random.id = 'random-button'
        random.textContent = 'Surprise Me!';

        const status = document.createElement('p');
        status.setAttribute('role', 'status');
        status.id = 'status'
        status.textContent = 'Status: ';

        const body = document.createElement('pokemon-body');
        const frag = document.createDocumentFragment();
        frag.append(name, image, random, status);
        body.appendChild(frag);

        frag.append(heading, body);
        this.appendChild(frag);
    }

    attachEventListeners() {
        const random = this.querySelector('#random-button');
        const name = this.querySelector('#name');
        const image = this.querySelector('#pokemon-image');

        random.addEventListener('click', async () => {
            let data = await this.loadMessage('random');

            let id = data.id;

            image.display = 'block';
            let url = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/' + id + '.png';
            image.src = url;

            name.textContent = 'It\'s ' + titleCase(data.name) + '!';
        });
    }

    async loadPokemonCount() {
        let data = await this.loadMessage('count');
        this.pokemonCount = data.count;
    }

    static get observedAttributes() {
        return ['disabled']
    }

    attributeChangedCallback(name) {
        if (name === 'disabled') {
            this.updateVisibility();
        }
    }

    updateVisibility() {
        const body = this.querySelector('pokemon-body');

        if (this.hasAttribute('disabled')) {
            body.style.display = 'none';
        } else {
            body.style.display = 'flex';
        }
    }

    async loadMessage(type) {
        const statusMessage = this.querySelector('#status');

        if (type === 'count') {
            statusMessage.textContent = 'Status: Requesting Total Pokemon Count';
        } else {
            statusMessage.textContent = 'Status: Request Started';
        }
        
        try {
            if (type !== 'count') {
                await this.pokemonCountRequest;
            }

            let response;
            if (type === 'count') {
                response = await fetch('https://pokeapi.co/api/v2/pokemon-species/');
            } else if (type === 'random') {
                if (this.pokemonCount < 1) {
                    throw new Error('Invalid Pokemon Count');
                }

                let id = Math.floor(Math.random() * this.pokemonCount) + 1;
                let url = 'https://pokeapi.co/api/v2/pokemon/' + id + '/';
                response = await fetch(url);
            } else {
                throw new Error('Invalid type.');
            }
            if (!response.ok) {
                throw new Error(`HTTP status ${response.status}`);
            }

            const data = await response.json();
            if (typeof data?.count !== 'number' && typeof data?.name !== 'string') {
                throw new Error('Expected a message in the response.');
            }
            statusMessage.textContent = 'Status: Request Successful';
            return data;
        } catch (error) {
            statusMessage.textContent = 'Status: Request Failed. Check your internet condition and click to try again.';
            console.error('Could not load the message.', error);
        }

    }
}

function titleCase(s) {
    return s.toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
}

customElements.define('pokemon-api', PokemonAPI);

const visibilityButton = document.querySelector('#pokemon-toggle');
visibilityButton.style.display = 'block';

const pokemonApi = document.querySelector('pokemon-api');

let minimized = false;
let panelMode = 'shown';
try {
    panelMode = localStorage.getItem('pokemon-api-panel-mode');
} catch (error) {
    console.warn('The panel preference could not be recovered.');
}
if (panelMode === 'shown') {
    minimized = false;
} else if (panelMode === 'hidden') {
    minimized = true;
} else {
    console.warn('Invalid panel mode.');
}


visibilityButton.addEventListener('click', () => {
    if (minimized) {
        minimized = false;
        try {
            localStorage.setItem('pokemon-api-panel-mode', 'shown');
        } catch (error) {
            console.warn('The panel preference could not be saved.');
        }
    } else {
        minimized = true;
        try {
            localStorage.setItem('pokemon-api-panel-mode', 'hidden');
        } catch (error) {
            console.warn('The panel preference could not be saved.');
        }
    }
    pokemonApi.toggleAttribute('disabled');
});