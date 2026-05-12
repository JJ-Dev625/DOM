function createPage() {
    const app = document.getElementById('app'); 
    const nav = document.createElement('nav');
    const homeLink = document.createElement('a');
    homeLink.textContent = 'Accueil';
    const about = document.createElement('a');
    aboutLink.textContent = 'A propos';
    const fetchDataLink = document.createElement('a');
    fetchDataLink.textContent = 'Fetch';
    const networksLink = document.createElement('a');
    networksLink.textContent = 'Réseaux';
   

    nav.appendChild(homeLink);
    nav.appendChild(aboutLink);
    nav.appendChild(fetchDataLink);
    nav.appendChild(networksLink);

    app.appendChild(nav);
   
}

createPage()
//mon ordinateur n'arrête pas de planté 