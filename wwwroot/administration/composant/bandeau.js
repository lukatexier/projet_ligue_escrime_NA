class EntetePublic extends HTMLElement {
    constructor() {
      super();
    }
  
    connectedCallback() {
      this.innerHTML = this.render();
  
      // Actions des boutons
      this.querySelector('#home-button')?.addEventListener('click', () => {
        window.location.href = "../../index.html";
      });
  
      this.querySelector('#login-button')?.addEventListener('click', () => {
        window.location.href = "login.html";
      });
    }
  
    render() {
      return `
        <nav class="navbar sticky-top bg-dark">
          <div class="container-fluid">
            <a class="navbar-brand text-white" href="#">
              <img src="/ressources/logo_ligue.png" style="width:60px" />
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
            <h5 class="offcanvas-title" id="offcanvasNavbarLabel">Bienvenue</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <div class="offcanvas-body">
            <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
              <li class="nav-item mb-2">
                <button class="btn btn-outline-secondary w-100" id="home-button">Accueil</button>
              </li>
              <li class="nav-item">
                <button class="btn btn-outline-primary w-100" id="login-button">Connexion</button>
              </li>
            </ul>
          </div>
        </div>
      `;
    }
  }
  
  window.customElements.define("entete-public", EntetePublic);
  