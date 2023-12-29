<template>
  <div class="card-container">
    <div class="flex-container">
      <div class="title">
        <h3>Alerte 1</h3>
      </div>
      <div class="options">
        <img class="edit-btn" src="@/assets/preferences/alerts/edit.svg" />
        <img class="delete-btn" src="@/assets/preferences/alerts/delete.svg" />
      </div>
    </div>
    <div class="offer-button">
      <button>Voir les offres</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "AlertCard",
};
</script>

<style scoped>
.card-container {
  background-color: white;
  display: block;
  border: 1px solid #C4C4C4;
  border-radius: 10px;
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.1); 
  margin-top:2%;
  margin-bottom:2%;
}


.flex-container {
  display: flex;
  padding: 20px;
  justify-content: space-between; /* Add this line to distribute space between title and options */
}

.options img:hover {
  cursor:pointer;
}

.options .delete-btn {
  margin-left:50px;
}

.offer-button {
  text-align: right; /* Align the button to the right */
  margin: 0 20px; /* Add margin for spacing between button and options */
}

.offer-button button {
  border-radius: 50px;
  border: 1px solid black;
  padding: 5px 20px;
  text-align: center;
  display: inline-block;
  vertical-align: middle;
  background-color: white;
  color: black;
  width: fit-content;
  height: 41px;
  max-width: 469px;
  margin-top: 2%;
  margin-bottom: 2%;
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
  position: relative;
}
</style>
