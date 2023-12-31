<template>
  <div class="p-contact-container">
    <span class="pc-heading">Mes coordonnées</span>
    <div class="pc-info">
      <div class="pc-grid-container">
        <div class="pc-fields-container">
          <span :class="{ 'pc-label': true, 'pc-disabled': !data.email }"
            >e-mail</span
          >
          <span v-if="!data.email" class="pc-value pc-disabled"
            >xyz@thanks-boss.com</span
          >
          <a v-else :href="'mailto:' + data.email" class="pc-value">{{
            data.email
          }}</a>
        </div>
        <div class="pc-fields-container">
          <span :class="{ 'pc-label': true, 'pc-disabled': !data.linkedIn }"
            >LinkedIn</span
          >
          <span v-if="!data.linkedIn" class="pc-value pc-disabled"
            >https://</span
          >
          <a v-else :href="data.linkedIn" target="_blank" class="pc-value">{{
            data.linkedIn
          }}</a>
        </div>
        <div class="pc-fields-container">
          <span :class="{ 'pc-label': true, 'pc-disabled': !data.portfolio }"
            >Portfolio</span
          >
          <span v-if="!data.portfolio" class="pc-value pc-disabled"
            >https://</span
          >
          <a v-else :href="data.portfolio" target="_blank" class="pc-value">{{
            data.portfolio
          }}</a>
        </div>
      </div>
      <div class="pc-grid-container">
        <div class="pc-fields-container">
          <div class="pc-fields-container">
            <span :class="{ 'pc-label': true, 'pc-disabled': !data.others }"
              >Autre</span
            >
            <span v-if="!data.others" class="pc-value pc-disabled"
              >https://</span
            >
            <a v-else :href="data.others" target="_blank" class="pc-value">{{
              data.others
            }}</a>
          </div>
        </div>
        <div class="pc-fields-container">
          <div class="pc-fields-container">
            <span :class="{ 'pc-label': true, 'pc-disabled': !data.phone }"
              >Téléphone</span
            >
            <span v-if="!data.phone" class="pc-value pc-disabled"
              >06 00 00 00 00</span
            >
            <a v-else :href="data.phone" target="_blank" class="pc-value">{{
              data.phone
            }}</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PersonalContactCard",
  props: {
    data: {
      type: Object,
      default: {},
    },
  },
  created(){
    console.log(this.data)
  }
};
</script>

<style scoped>
.p-contact-container {
  display: grid;
  width: 697px;
  height: 328px;
  background-color: white;
  margin:auto;
  border-bottom:1px solid #C4C4C4;
}
.pc-info {
  display: flex;
  width: inherit;
  height: 220px;
  gap: 25px;
}
.pc-grid-container {
  display: block;
  width: 336px;
  height: 220px;
}
.pc-fields-container {
  display: grid;
  margin-bottom: 20px;
  height: 60px;
}

.pc-heading {
  font-size: 30px;
  font-weight: 500;
}

.pc-label {
  font-weight: 600;
}

.pc-value {
  font-weight: 300;
}

.pc-disabled {
  color: #e5e5e5;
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
