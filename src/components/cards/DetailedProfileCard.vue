<template>
  <div class="detailed-profile-card-container">
    <div class="detailed-profile-card-body">
      <div class="detailed-profile-card-content">
        <div v-if="data.personalDetails?.nominative" class="detailed-profile-card-image">
          <img class="detailed-profile-profile-photo" :src="data.personalDetails?.image" alt="Profile Image" />
        </div>
        <div v-else class="detailed-profile-card-image">
          <img src="@/assets/recharche/Avatar.svg" alt="Profile Image" />
        </div>
        <div class="detailed-profile-card-details">
          <div class="detailed-profile-title-subtitle">
            <span class="detailed-profile-subtitle">{{
              data.personalDetails?.title || "Example Title"
            }}</span>
            <span
              v-if="data.personalDetails?.nominative"
              class="detailed-profile-title"
              >{{ data.personalDetails?.name || "Example Name" }}</span
            >
            <div v-else class="detailed-profile-anon">
              <span>Activer le mode “nominatif”</span>
            </div>
          </div>
          <div class="detailed-profile-badges-container">
            <div class="detailed-profile-badges-container-personal-details">
              <div
                class="personal-details"
                v-if="data.personalDetails?.isConfirmed"
              >
                <img src="@/assets/preferences/favorites/experience.svg" />
                <span>Confirmé</span>
              </div>
              <div
                class="personal-details"
                v-if="data.personalDetails?.Exp"
              >
                <img src="@/assets/preferences/favorites/experience.svg" />
                <span>Expérience</span>
              </div>
              <div class="personal-details">
                <img src="@/assets/preferences/favorites/locationPin.svg" />
                <span>{{
                  data.personalDetails?.address || "Example Address"
                }}</span>
              </div>
              <div class="personal-details">
                <img src="@/assets/preferences/favorites/contact.svg" />
                <span
                  >{{
                    data.personalDetails?.hiringDetails ||
                    "Example Hiring Details"
                  }}
                </span>
              </div>
            </div>
            <div class="detailed-profile-badges-container-badges">
              <Badge :BadgeText="'B2C'" :BadgeColor="'yellow'"></Badge>
              <Badge
                :BadgeText="'accessibilité'"
                :BadgeColor="'yellow'"
              ></Badge>
              <Badge :BadgeText="'design inclusif'"></Badge>
              <Badge :BadgeText="'...'"></Badge>
            </div>
            <div class="detailed-profile-badges-container-badges">
              <Badge :BadgeText="'équipe'" :BadgeColor="'yellow'"></Badge>
              <Badge :BadgeText="'équité numérique'"></Badge>
              <Badge :BadgeText="'...'"></Badge>
            </div>
          </div>
          <div class="detailed-profile-date-and-save">
            <div class="detailed-profile-date">
              <span>Publié : JJ/MM/AAAA</span>
            </div>
            <div class="detailed-profile-save">
              <img src="@/assets/detailedprofile/save_nonfill.svg" />
              <span>0</span>
            </div>
          </div>
          <div class="detailed-profile-buttons-container">
            <CustomButton
              :ButtonText="'Télécharger profil'"
              :ButtonType="'dark'"
            ></CustomButton>
            <img src="@/assets/detailedprofile/save_fill.svg" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CustomButton from "../inputs/CustomButton";
import Badge from "../badges/Badge";
export default {
  name: "DetailedProfileCard",
  components: {
    CustomButton,
    Badge,
  },
  props: {
    data: {
      type: Object,
    },
  },
  created(){
    console.log(this.data.personalDetails?.image)
  }
};
</script>

<style scoped>
.detailed-profile-card-container {
  width: 1320px;
  height: 498px;
  background-color: white;
  padding: 10px 50px 70px 50px;
  border-bottom: 1px solid #c4c4c4;
}
.detailed-profile-card-body {
  width: 1220px;
  height: 416px;
  background-color: white;
}

.detailed-profile-card-content {
  display: flex;
  justify-content: center;
  gap: 40px;
}

.detailed-profile-card-image {
  display: flex;
  margin-bottom: auto;
}

.detailed-profile-card-image img {
  margin-bottom: auto;
}
.detailed-profile-card-details {
  display: grid;
  grid-gap: 40px;
  width: 544px;
  height: 416px;
}

.detailed-profile-title-subtitle {
  width: 544px;
  height: 113px;
}
.detailed-profile-subtitle {
  font-size: 30px;
  font-weight: 300;
}
.detailed-profile-title {
  font-size: 48px;
  font-weight: 700;
}
.detailed-profile-subtitle,
.detailed-profile-title {
  display: block;
  font-family: Outfit;
}
.detailed-profile-badges-container {
  display: grid;
  grid-gap: 15px;
  width: 478px;
  height: 113px;
}
.detailed-profile-badges-container-personal-details {
  display: flex;
  width: 478px;
  height: 25px;
  gap: 10px;
  margin-bottom: 16px;
}
.personal-details {
  display: flex;
  gap: 10px;
}
.personal-details img {
  width: 21px;
  height: 21px;
}
.detailed-profile-badges-container-badges {
  display: flex;
  width: 478px;
  height: 29px;
  gap: 10px;
}
.detailed-profile-date-and-save {
  display: flex;
  justify-content: space-between;
  width: 544px;
  height: 21px;
}

.detailed-profile-save {
  display: flex;
}
.detailed-profile-save img {
  margin-top: auto;
  margin-bottom: auto;
}
.detailed-profile-buttons-container {
  width: 308px;
  height: 49px;
}
.detailed-profile-buttons-container img {
  margin-left: 25px;
}

.detailed-profile-anon {
  margin-top: 5%;
  display: flex;
  width: 544px;
  height: 38px;
  border-radius: 0px 50px 50px 0px;
  background-color: white;
  box-shadow: 0px 0px 50px 0px #00000040;
}

.detailed-profile-anon span {
  margin-left: 19px;
  margin-top: auto;
  margin-bottom: auto;
  font-size: 18px;
  font-weight: 600;
  font-family: Outfit;
  color: #ff6600;
}

.detailed-profile-profile-photo{
  width: 168px;
  height: 170px;
  border-radius: 50%;
}
</style>
