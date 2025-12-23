// EnteteLena.js
class Entete extends HTMLElement {
    constructor() {
      super();
    }
  
    async connectedCallback() {
      const urlapplication = window.location.protocol + '//' + window.location.host;
      const response = await fetch(urlapplication + '/api/login/checkAccess');
      if (response.ok) {
        const utilisateur = await response.json();
        this.innerHTML = this.render(utilisateur);
        this.querySelector('#logout-button').addEventListener('click', this.logout);
        this.querySelector('#home-button')?.addEventListener('click', () => {
            window.location.href = "accueilUser.html";
          });
          this.querySelector('#competition-button')?.addEventListener('click', () => {
            window.location.href = "competition.html";
          });
          this.querySelector('#user-button')?.addEventListener('click', () => {
            window.location.href = "utilisateur.html";
          });

      } else {
        self.location = "../login.html";
      }
    }
  
    async logout() {
      try {
        const res = await fetch('/api/logout', { method: 'POST' });
        if (res.ok) {
          window.location.href = "../index.html";
        } else {
          alert("Erreur lors de la déconnexion.");
        }
      } catch (e) {
        console.error("Erreur lors de la déconnexion :", e);
        alert("Erreur réseau.");
      }
    }
  
    render(utilisateur) {
      return `
        <nav class="navbar sticky-top bg-dark">
          <div class="container-fluid">
            <a class="navbar-brand text-white" href="#">
              <img src="/ressources/logo_ligue.png" style="width:32px" />
              &nbsp;Ligue d'Escrime Nouvelle-Aquitaine
            </a>
            <button class="btn btn-sm btn-dark" type="button" data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </nav>
  
        <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
          <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="offcanvasNavbarLabel">${utilisateur.login}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <div class="offcanvas-body">
            <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
              <li class="nav-item mb-2">
                <button class="btn btn-outline-danger w-100" id="logout-button">Déconnexion</button>
              </li>
              <li class="nav-item mb-2">
                <button class="btn btn-outline-secondary w-100" id="home-button">Accueil</button>
              </li>
              <li class="nav-item mb-2">
                <button class="btn btn-outline-primary w-100" id="user-button">Utilisateurs</button>
              </li>
              <li class="nav-item mb-2">
                <button class="btn btn-outline-primary w-100" id="competition-button">Compétitions</button>
              </li>

            </ul>
          </div>
        </div>
      `;
    }
  }
  
  window.customElements.define("entete-lena", Entete);
  