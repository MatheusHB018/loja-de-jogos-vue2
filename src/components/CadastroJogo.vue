<template>
  <div class="form-container">
    <h2>Cadastrar Jogo</h2>
    <form @submit.prevent="cadastrarJogo">
      <input v-model="jogo.nome" placeholder="Nome do Jogo" required />
      <input v-model="jogo.plataforma" placeholder="Plataforma (Steam/Epic)" required />
      <input v-model="jogo.preco" type="number" placeholder="Preço" required />
      <button type="submit">Cadastrar</button>
    </form>
    <p v-if="mensagem">{{ mensagem }}</p>
  </div>
</template>

<script>
export default {
  name: "CadastroJogo",
  data() {
    return {
      jogo: { nome: "", plataforma: "", preco: "" },
      mensagem: ""
    };
  },
  methods: {
    cadastrarJogo() {
      this.$emit("novo-jogo", { ...this.jogo });
      this.mensagem = "Jogo cadastrado com sucesso!";
      this.jogo = { nome: "", plataforma: "", preco: "" };
    }
  }
};
</script>