<template>
  <div class="lista-container">
    <h2>Jogos Cadastrados</h2>
    <table class="tabela-jogos">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Plataforma</th>
          <th>Preço</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(jogo, index) in jogos" :key="index">
          <td>{{ jogo.nome }}</td>
          <td>{{ jogo.plataforma }}</td>
          <td>R$ {{ jogo.preco }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "ListaJogos",
  props: ["jogos"]
};
</script>

<style>
/* Menu de Navegação Aprimorado e Formal */
/* Este menu utiliza Flexbox para um layout flexível e centralizado, com espaçamento uniforme e transições suaves. */
/* Melhorias incluem: padding aumentado para melhor usabilidade, bordas arredondadas para um visual moderno, */
/* sombra para profundidade, e responsividade completa para dispositivos móveis. */
/* O design é formal, com cores neutras e tipografia legível, focando em acessibilidade e elegância. */

.menu {
  display: flex; /* Layout flexível para alinhamento horizontal */
  justify-content: center; /* Centraliza os itens no eixo horizontal */
  align-items: center; /* Alinha verticalmente no centro */
  gap: 25px; /* Espaçamento consistente entre links (aumentado para formalidade) */
  background: linear-gradient(135deg, #333, #555); /* Fundo com gradiente sutil para elegância */
  padding: 20px 30px; /* Padding generoso para respiro e formalidade */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* Sombra mais pronunciada para profundidade */
  border-radius: 8px; /* Bordas arredondadas para suavizar o visual */
  margin: 0 auto; /* Centraliza o menu na página */
  max-width: 1200px; /* Largura máxima para evitar expansão excessiva */
  flex-wrap: wrap; /* Permite quebra em telas pequenas */
}

.menu a {
  color: #fff; /* Cor branca para alto contraste */
  font-size: 18px; /* Tamanho de fonte legível e formal */
  font-weight: 500; /* Peso médio para ênfase sutil */
  text-decoration: none; /* Remove sublinhado padrão para limpeza */
  padding: 12px 18px; /* Padding maior para áreas de clique acessíveis */
  border-radius: 6px; /* Bordas arredondadas para modernidade */
  transition: all 0.3s ease; /* Transição suave para todas as propriedades */
  position: relative; /* Para efeitos de pseudo-elementos, se necessário */
}

.menu a:hover {
  background-color: rgba(255, 255, 255, 0.1); /* Fundo semi-transparente no hover para feedback */
  color: #f0f0f0; /* Tom ligeiramente mais claro */
  text-decoration: underline; /* Sublinhado para indicar interatividade */
  transform: translateY(-2px); /* Elevação sutil no hover para dinamismo */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); /* Sombra adicional no hover */
}

.menu a:active {
  transform: translateY(0); /* Retorna ao normal ao clicar */
}

/* Responsividade: Ajustes para tablets e celulares */
@media (max-width: 768px) {
  .menu {
    gap: 20px; /* Espaçamento reduzido */
    padding: 15px 20px; /* Padding menor */
    border-radius: 6px; /* Bordas ligeiramente menores */
  }
  
  .menu a {
    font-size: 16px; /* Fonte menor */
    padding: 10px 15px; /* Padding ajustado */
  }
}

@media (max-width: 480px) {
  .menu {
    flex-direction: column; /* Empilha verticalmente para melhor usabilidade */
    gap: 15px; /* Espaçamento vertical */
    padding: 15px; /* Padding compacto */
    border-radius: 4px; /* Bordas ainda menores */
  }
  
  .menu a {
    font-size: 14px; /* Fonte compacta */
    padding: 10px 12px; /* Padding reduzido */
  }
}

/* Tabela Bonita, Visualmente Atraente e Centralizada */
/* Esta tabela é projetada para exibir produtos ou dados de forma elegante, com bordas arredondadas, */
/* cores alternadas para linhas, hover effects, e responsividade. Usa gradientes e sombras para um visual moderno. */
/* Agora centralizada horizontalmente na página com margin: 0 auto; e largura ajustada para não ocupar 100%. */

.product-table {
  width: 90%; /* Largura reduzida para permitir centralização (antes era 100%) */
  max-width: 1200px; /* Largura máxima para evitar expansão excessiva */
  margin: 20px auto; /* Centraliza horizontalmente na página (0 margem vertical, auto horizontal) */
  border-collapse: collapse; /* Remove espaçamento entre células */
  background: linear-gradient(135deg, #fff, #f9f9f9); /* Fundo com gradiente sutil */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); /* Sombra para profundidade */
  border-radius: 10px; /* Bordas arredondadas para elegância */
  overflow: hidden; /* Esconde overflow para bordas arredondadas */
  font-family: 'Segoe UI', sans-serif; /* Fonte moderna e formal */
}

.product-table th,
.product-table td {
  padding: 15px 20px; /* Padding generoso para respiro */
  text-align: left; /* Alinhamento à esquerda para legibilidade */
  border-bottom: 1px solid #ddd; /* Linha fina entre linhas */
  transition: background-color 0.3s ease; /* Transição suave para hover */
}

.product-table th {
  background: linear-gradient(135deg, #007bff, #0056b3); /* Fundo azul gradiente para cabeçalhos */
  color: #fff; /* Texto branco */
  font-weight: 600; /* Peso semi-negrito */
  text-transform: uppercase; /* Maiúsculas para formalidade */
  letter-spacing: 0.5px; /* Espaçamento de letras para elegância */
}

.product-table tr:nth-child(even) {
  background-color: #f8f9fa; /* Cor alternada para linhas pares (zebrado) */
}

.product-table tr:hover {
  background-color: #e3f2fd; /* Azul claro no hover para feedback */
  transform: scale(1.01); /* Leve zoom para destaque */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); /* Sombra adicional no hover */
}

.product-table img {
  width: 80px; /* Largura fixa para imagens */
  height: 80px; /* Altura fixa */
  object-fit: cover; /* Mantém proporção sem distorcer */
  border-radius: 6px; /* Bordas arredondadas para imagens */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Sombra sutil */
}

.product-table .price {
  font-weight: bold; /* Destaque para preços */
  color: #28a745; /* Verde para indicar positividade */
  font-size: 16px; /* Tamanho maior */
}

.product-table .btn-add-cart {
  background: linear-gradient(135deg, #28a745, #218838); /* Gradiente verde */
  color: #fff; /* Texto branco */
  border: none; /* Remove borda */
  padding: 8px 12px; /* Padding interno */
  border-radius: 6px; /* Bordas arredondadas */
  cursor: pointer; /* Cursor de ponteiro */
  font-size: 14px; /* Tamanho de fonte */
  transition: all 0.3s ease; /* Transições suaves */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Sombra */
}

.product-table .btn-add-cart:hover {
  background: linear-gradient(135deg, #218838, #1e7e34); /* Gradiente mais escuro no hover */
  transform: translateY(-2px); /* Elevação */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* Sombra maior */
}

/* Responsividade para a tabela */
@media (max-width: 768px) {
  .product-table {
    width: 95%; /* Largura um pouco maior em tablets para melhor uso do espaço */
    font-size: 14px; /* Fonte menor */
  }
  
  .product-table th,
  .product-table td {
    padding: 10px 15px; /* Padding reduzido */
  }
  
  .product-table img {
    width: 60px; /* Imagens menores */
    height: 60px;
  }
}

@media (max-width: 480px) {
  .product-table {
    width: 100%; /* Largura total em celulares para maximizar espaço */
    font-size: 12px; /* Fonte ainda menor */
  }
  
  .product-table th,
  .product-table td {
    padding: 8px 10px; /* Padding compacto */
  }
  
  .product-table img {
    width: 50px; /* Imagens pequenas */
    height: 50px;
  }
}
</style>
