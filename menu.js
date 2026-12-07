document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("navbar-container");
  if (!container) return;

  // 1. Injeta o HTML da Navbar com todos os links do sistema
  container.innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3 mb-4">
      <a class="navbar-brand fw-bold" href="#">MyBar</a>
      
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuMyBar">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="menuMyBar">
        <ul class="navbar-nav me-auto">
          <li class="nav-item menu-item" data-perfis="GARCOM,ADMINISTRADOR">
            <a class="nav-link" href="contas.html">Contas</a>
          </li>
          <li class="nav-item menu-item" data-perfis="ADMINISTRADOR">
            <a class="nav-link" href="cardapio.html">Cardápio</a>
          </li>
          <li class="nav-item menu-item" data-perfis="ADMINISTRADOR">
            <a class="nav-link" href="tipos.html">Tipos de Itens</a>
          </li>
          <li class="nav-item menu-item" data-perfis="ADMINISTRADOR">
            <a class="nav-link" href="usuarios.html">Usuários</a>
          </li>
          <li class="nav-item menu-item" data-perfis="ADMINISTRADOR">
            <a class="nav-link" href="config.html">Configurações</a>
          </li>
          <li class="nav-item menu-item" data-perfis="ADMINISTRADOR">
            <a class="nav-link" href="relatorio.html">Relatório</a>
          </li>
          <li class="nav-item menu-item" data-perfis="COZINHA">
            <a class="nav-link" href="cozinha.html">Cozinha</a>
          </li>
          <li class="nav-item menu-item" data-perfis="ATENDENTE_BALCAO">
            <a class="nav-link" href="entregas.html">Entregas</a>
          </li>
        </ul>

        <div class="d-flex align-items-center gap-3">
          <span id="badge-modo" class="badge bg-warning text-dark">Modo Gestão</span>
          <button class="btn btn-outline-light btn-sm" onclick="sair()">Sair</button>
        </div>
      </div>
    </nav>
  `;

  // 2. Filtra o que aparece conforme o perfil salvo no Login
  const perfilLogado = localStorage.getItem("perfil") || "ADMINISTRADOR";

  document.querySelectorAll(".menu-item").forEach(item => {
    const perfisPermitidos = item.getAttribute("data-perfis").split(",");
    if (!perfisPermitidos.includes(perfilLogado)) {
      item.classList.add("d-none");
    }
  });
});

function sair() {
  localStorage.clear();
  window.location.href = "login.html";
}