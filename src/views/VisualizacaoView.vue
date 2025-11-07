<template>
  <div class="visualizacao-view">
    <ListaJogos :jogos="jogos" />
    <RodapeSite />
  </div>
</template>

<script>
import ListaJogos from "@/components/ListaJogos.vue";
import RodapeSite from "@/components/RodapeSite.vue";

export default {
  name: "VisualizacaoView",
  props: ["jogos"],
  components: { ListaJogos, RodapeSite }
};
</script>