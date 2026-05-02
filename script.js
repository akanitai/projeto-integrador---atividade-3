// Função para simular erro de requisição ao buscar calendários
function simularErroReq(tipo) {
  // Simulando um atraso de requisição e disparando o erro (Toast)
  Toastify({
      text: `Erro ao carregar Calendário ${tipo}: Servidor indisponível no momento.`,
      duration: 4000,
      close: true,
      gravity: "top", // top ou bottom
      position: "right", // left, center ou right
      stopOnFocus: true, // Impede o fechamento ao passar o mouse
      style: {
          background: "linear-gradient(to right, #ff5f6d, #ffc371)", // Estilo de erro (quente)
          borderRadius: "8px",
          boxShadow: "0 3px 10px rgba(0,0,0,0.2)"
      },
      onClick: function(){} // Callback após clicar
  }).showToast();
}

document.addEventListener('DOMContentLoaded', () => {
  console.log("Sistema ImunoSaúde: Módulo de Feedback Ativado.");
});