<template>
  <div class="cadastro-view">
    <CadastroJogo @novo-jogo="$emit('novo-jogo', $event)" />
    <RodapeSite />
  </div>
</template>

<script>
import CadastroJogo from "@/components/CadastroJogo.vue";
import RodapeSite from "@/components/RodapeSite.vue";

export default {
  name: "CadastroView",
  components: { CadastroJogo, RodapeSite }
};
</script>
