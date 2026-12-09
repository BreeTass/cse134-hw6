let list = document.querySelector('.timeline-list');

let placeholder = document.createElement('li');
placeholder.style.display = 'none';
placeholder.id = 'fallback-message';

let placeholderText = document.createElement('p');
placeholderText.innerHTML = '<em>There are no search results.</em>';

placeholder.appendChild(placeholderText);
list.appendChild(placeholder);

function filterList(input) {
    let lowercaseInput = input.toLowerCase();
    
    let listItems = list.querySelectorAll('.project-card');

    let hasItems = false;
    for (let li of listItems) {
        let title = li.querySelector('.title').innerText.toLowerCase();
        if (title.indexOf(lowercaseInput) > -1) {
            li.style.display = '';
            hasItems = true;
        } else {
            li.style.display = 'none';
        }
    }

    if (hasItems) {
        placeholder.style.display = 'none';
    } else {
        placeholder.style.display = '';
    }
}

let form = document.querySelector('#search-form');
let search = document.querySelector('#search-bar');
let statusMessage = document.querySelector('#status-message');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        statusMessage.innerText = 'Status: Loading';

        const destination = 'https://api.oq-134b.site/validate-inputs';
        let response = await fetch(destination, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ inputs: { query: search.value }})
        });

        const data = await response.json();

        if (!response.ok) {
            let message = `HTTP Response Status: ${response.status}.`;
            if (typeof data?.error === 'string') {
                message = message + ` Error message: ${data.error}`;
            } else {
                message = message + ' No error message received.';
            }
            throw new Error(message);
        }

        if (typeof data?.inputs.query !== 'string') {
            throw new Error('Expected a string in the search query.');
        }

        statusMessage.innerText = 'Status: Success';
        filterList(data.inputs.query);

        let url = new URL(window.location);
        url.searchParams.set('q', data.inputs.query);

        history.pushState(null, '', url);
    } catch (error) {
        console.log(error);
        statusMessage.innerText = `Status: Request failed. ${error}. Check your internet status and resubmit to try again.`;
    }
});

function refreshResults() {
    let params = new URLSearchParams(window.location.search);
    let query = params.get('q') || '';
    search.value = query;
    filterList(query);
}
refreshResults();

window.addEventListener('popstate', () => {
    refreshResults();
});