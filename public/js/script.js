document.addEventListener("DOMContentLoaded", function() {
    console.log("Intranet carregada!");
  });
  
  document.addEventListener("DOMContentLoaded", function() {
    // Carrega o arquivo HTML da navbar
    fetch('navbar.html')
      .then(response => response.text())
      .then(html => {
        // Injeta o conteúdo da navbar no elemento com o id "navbar-container"
        document.getElementById('navbar-container').innerHTML = html;
      })
      .catch(error => {
        console.warn('Erro ao carregar a navbar:', error);
      });
  });