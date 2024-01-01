<template>
  <div class="pe-container">
    <span class="pe-heading">{{ cardTitle }}</span>
    <PersonalExperienceSingle v-for="(experience, index) in data" :key="index" :data="experience"></PersonalExperienceSingle>
    <SeeMoreButton :name="'Afficher plus'"></SeeMoreButton>
  </div>
</template>

<script>
import PersonalExperienceSingle from "./PersonalExperienceSingle"
import SeeMoreButton from "../inputs/SeeMoreButton"
export default {
  name: "PersonalExperienceCard",
  components:{
    PersonalExperienceSingle,
    SeeMoreButton
  },
  props: {
    cardTitle:{
        type:String,
        required:true
    },
    data: {
      type: Object,
      default: [],
    },
  },
};
</script>

<style scoped>
.pe-container {
  display: grid;
  grid-gap:12px;
  width: 697px;
  height: auto;
  background-color: white;
  margin: auto;
}
.pe-single-card-container {
  display: grid;
}

.pe-heading {
  font-size: 30px;
  font-weight: 500;
}

span {
  font-size: 18px;
  font-family: Outfit;
}

</style>
