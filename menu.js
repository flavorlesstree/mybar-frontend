function carregarMenu() {
  const container = document.getElementById("menu-container");
  if (container === null) {
    return;
  }

  // Injeta o HTML do menu com todos os links do sistema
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
            <a class="nav-link" href="cardapio.html">Gestão Cardápio</a>
          </li>
          <li class="nav-item menu-item" data-perfis="ADMINISTRADOR">
            <a class="nav-link" href="tipos-itens.html">Tipos de Itens</a>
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

  // Mostra o modo atual (a tela de configuração é que vai salvar "modo")
  if (localStorage.getItem("modo") === "ATENDIMENTO") {
    document.getElementById("badge-modo").textContent = "Modo Atendimento";
  }

  // Filtra o que aparece conforme o perfil salvo no Login
  const perfilLogado = localStorage.getItem("perfil") || "ADMINISTRADOR";
  const itensDoMenu = document.querySelectorAll(".menu-item");

  for (const item of itensDoMenu) {
    const perfisPermitidos = item.getAttribute("data-perfis").split(",");
    if (!perfisPermitidos.includes(perfilLogado)) {
      item.classList.add("d-none");
    }
  }
}

function sair() {
  localStorage.removeItem("perfil"); // mantém o "modo" salvo
  window.location.href = "login.html";
}

// Executa a função assim que a página terminar de carregar
document.addEventListener("DOMContentLoaded", carregarMenu);