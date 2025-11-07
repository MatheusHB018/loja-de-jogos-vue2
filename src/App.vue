
<template>
  <div>
    <nav class="menu">
      <router-link to="/">Cadastro</router-link>
      <router-link to="/visualizar">Visualização</router-link>
    </nav>
    <router-view :jogos="jogos" @novo-jogo="adicionarJogo" />
  </div>
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      jogos: [
        { nome: "Cyberpunk 2077", plataforma: "Steam", preco: 199.99 },
        { nome: "Fortnite", plataforma: "Epic", preco: 0.00 },
        { nome: "The Witcher 3", plataforma: "Steam", preco: 79.99 },
        { nome: "GTA V", plataforma: "Steam", preco: 99.99 },
        { nome: "Red Dead Redemption 2", plataforma: "Steam", preco: 249.99 },
        { nome: "Valorant", plataforma: "Epic", preco: 0.00 },
        { nome: "League of Legends", plataforma: "Epic", preco: 0.00 },
        { nome: "Minecraft", plataforma: "Steam", preco: 129.99 },
        { nome: "CS:GO", plataforma: "Steam", preco: 0.00 },
        { nome: "Dota 2", plataforma: "Steam", preco: 0.00 },
        { nome: "PUBG", plataforma: "Steam", preco: 49.99 },
        { nome: "Apex Legends", plataforma: "Steam", preco: 0.00 },
        { nome: "Hades", plataforma: "Steam", preco: 59.99 },
        { nome: "Stardew Valley", plataforma: "Steam", preco: 24.99 },
        { nome: "Among Us", plataforma: "Steam", preco: 10.99 },
        { nome: "Fall Guys", plataforma: "Epic", preco: 0.00 },
        { nome: "Rocket League", plataforma: "Epic", preco: 0.00 },
        { nome: "Overwatch 2", plataforma: "Epic", preco: 0.00 },
        { nome: "Diablo IV", plataforma: "Steam", preco: 349.99 },
        { nome: "Elden Ring", plataforma: "Steam", preco: 249.99 },
        { nome: "Resident Evil 4 Remake", plataforma: "Steam", preco: 249.99 },
        { nome: "Hogwarts Legacy", plataforma: "Steam", preco: 249.99 },
        { nome: "Far Cry 6", plataforma: "Steam", preco: 199.99 },
        { nome: "Assassin's Creed Valhalla", plataforma: "Steam", preco: 199.99 },
        { nome: "God of War", plataforma: "Steam", preco: 199.99 }
      ]
    };
  },
  methods: {
    adicionarJogo(jogo) {
      this.jogos.push(jogo);
    }
  }
};
</script>

 

<style>
/* Menu de Navegação Aprimorado */
/* Este menu usa Flexbox para centralizar os itens horizontalmente, com espaçamento uniforme. */
/* Adicionadas transições para suavizar interações, responsividade para dispositivos móveis, */
/* e melhorias visuais como padding e bordas para tornar a navegação mais intuitiva e acessível. */

.menu {
  display: flex; /* Usa Flexbox para layout flexível */
  justify-content: center; /* Centraliza os itens horizontalmente */
  align-items: center; /* Alinha verticalmente no centro */
  gap: 20px; /* Espaçamento entre os links */
  background: #333; /* Fundo escuro para contraste */
  padding: 15px 20px; /* Padding interno para respiro (aumentado para melhor toque) */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Sombra sutil para profundidade */
  flex-wrap: wrap; /* Permite quebra de linha em telas pequenas */
}

.menu a {
  color: #fff; /* Cor branca para texto, bom contraste */
  font-size: 18px; /* Tamanho de fonte legível */
  text-decoration: none; /* Remove sublinhado padrão */
  padding: 8px 12px; /* Padding para área de clique maior (melhora acessibilidade) */
  border-radius: 4px; /* Bordas arredondadas para aparência moderna */
  transition: background-color 0.3s ease, color 0.3s ease; /* Transição suave para hover */
}

.menu a:hover {
  background-color: #555; /* Fundo cinza escuro no hover para feedback visual */
  color: #fff; /* Mantém cor branca */
  text-decoration: underline; /* Sublinhado no hover para indicar interatividade */
}

/* Responsividade: Ajusta para telas menores */
@media (max-width: 768px) {
  .menu {
    gap: 15px; /* Reduz espaçamento em tablets */
    padding: 10px 15px; /* Padding menor */
  }
  
  .menu a {
    font-size: 16px; /* Fonte menor para caber melhor */
    padding: 6px 10px; /* Padding reduzido */
  }
}

@media (max-width: 480px) {
  .menu {
    flex-direction: column; /* Empilha verticalmente em celulares */
    gap: 10px; /* Espaçamento vertical */
    padding: 10px; /* Padding compacto */
  }
  
  .menu a {
    font-size: 14px; /* Fonte ainda menor */
    padding: 8px 12px; /* Padding ajustado */
  }
}
</style>
