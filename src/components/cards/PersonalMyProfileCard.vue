<template>
  <div class="p-my-profile-container">
    <span class="pmp-heading">Mon profil</span>
    <div class="pmp-info">
      <div class="pmp-flex-container pmp-cv">
        <span class="pmp-label">Mon CV : </span>
        <a
          href="https://camille-legendre_CV.pdf"
          target="_blank"
          class="pmp-value"
          >camille-legendre_CV.pdf</a
        >
      </div>
      <div class="pmp-about-me-container">
        <span class="pmp-label">A propos de moi</span>
        <span class="pmp-value"
          >5 ans d'expérience en construction et optimisation de l'expérience
          utilisateur, architecture de l'information et ergonomie d'interfaces
          digitales. Spécialisée dans l’accessibilité numérique et le e-santé,
          je peux vous accompagner dans l'amélioration de vos interfaces
          (applications e-santé, outil SaaS, objets connectés) mais aussi sur
          vos services et produits (expérience d’accueil etc.).
        </span>
      </div>
      <div class="pmp-badges-container">
        <span class="pmp-label">Avantages souhaités</span>
        <div class="pmp-flex-container pmp-badges">
          <Badge :BadgeText="'forfait FMD'" :BadgeColor="'nf-yellow'"></Badge>
          <Badge :BadgeText="'hybride'" :BadgeColor="'nf-yellow'"></Badge>
          <Badge :BadgeText="'espace détente'" :BadgeColor="'nf-yellow'"></Badge>
          <Badge :BadgeText="'yoga'" :BadgeColor="'nf-yellow'"></Badge>
          <Badge :BadgeText="'budget matériel'" :BadgeColor="'nf-yellow'"></Badge>
          <Badge :BadgeText="'...'" :BadgeColor="'nf-yellow'"></Badge>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Badge from "../badges/Badge";
export default {
  name: "PersonalContactCard",
  components: {
    Badge,
  },
  props: {
    data: {
      type: Object,
      default: {},
    },
  },
};
</script>

<style scoped>
.p-my-profile-container {
  display: block;
  width: 697px;
  height: 419px;
  background-color: white;
  margin: auto;
  border-bottom: 1px solid #c4c4c4;
}
.pmp-info {
  margin-top: 25px;
  display: grid;
  grid-gap: 25px;
  width: inherit;
}
.pmp-flex-container {
  display: flex;
}

.pmp-cv {
  height: 25px;
  gap:10px;
}

.pmp-about-me-container {
  display: grid;
  grid-gap:10px;
  height: 161px;
}

.pmp-badges-container {
  display: grid;
  grid-gap:10px;
  height: 65px;
}

.pmp-badges {
  gap: 10px;
  height: 29px;
}
.pmp-heading {
  font-size: 30px;
  font-weight: 500;
}

.pmp-label {
  font-weight: 600;
}

.pmp-value {
  font-weight: 300;
}

span {
  font-size: 18px;
  font-family: Outfit;
}
a {
  color: black;
  font-size: 18px;
  font-family: Outfit;
}
</style>
