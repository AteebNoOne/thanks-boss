<template>
  <HeaderBreadcrumb />
  <LoadingBar :loading="loading"></LoadingBar>
  <div class="card-container mycontainer--bg mycontainer--ellipsis">
    <div class="card-base card--base">
      <div>
        <img src="@/assets/Group.png" alt="" style="margin-top: -1px" />
        <p v-if="emailError" class="text-danger mt-4">{{ emailError }}</p>
        <h5 class="mt-4 title">Commençons par l&rsquo;essentiel</h5>
        <p style="margin: 22px 0 18px">
          Nous devons d&rsquo;abord en apprendre un peu plus sur vous.
        </p>
        <form @submit.prevent="submitForm" class="form form--width mt-3">
          <div class="mb-3 bg-white d-flex">
            <label for="firstName" class="mx-4">Votre prénom</label>
            <input
              type="text"
              id="firstName"
              v-model="formData.firstName"
              required
            />
          </div>
          <div class="mb-3 bg-white d-flex">
            <label for="lastName" class="mx-4">Votre nom</label>
            <input
              type="text"
              id="lastName"
              v-model="formData.lastName"
              required
            />
          </div>
          <div class="mb-3 bg-white d-flex">
            <label for="enterprise" class="mx-4">Entreprise</label>
            <input
              type="text"
              id="enterprise"
              v-model="formData.enterprise"
              required
              placeholder="Nom de votre entreprise"
            />
          </div>
          <div class="my-3 d-flex">
            <button type="button" class="back-button">Retour</button>
            <button type="submit" class="register-button">Continuer</button>
          </div>
        </form>

        <!-- <div class="mt-3">
            <h3>Mock Users:</h3>
            <ul>
              <li v-for="user in mockUsers" :key="user.id">
                {{ user.email }}
              </li>
            </ul>
          </div> -->
      </div>
    </div>
  </div>
</template>

<script>
import "./register.css";
import axios from "@/services/axios.js";
import { mapState, mapActions } from "vuex";
import { mapMutations } from "vuex";
import HeaderBreadcrumb from "@/components/subscription/HeaderBreadcrumb.vue";
import LoadingBar from "../../components/popups/LoadingBar.vue";

export default {
  components: {
    HeaderBreadcrumb,
    LoadingBar,
  },
  name: "SubscriptionStage12",
  computed: {
    ...mapState(["registrationData"]),
  },
  data() {
    return {
      formData: {
        firstName: "",
        lastName: "",
        enterprise: "",
      },
      emailError: null,
      loading: false,
    };
  },
  created() {
    this.setActiveBreadcrumb("> Informations utilisateur");
  },
  methods: {
    ...mapMutations(["setActiveBreadcrumb"]),
    ...mapActions(["updateRegistrationData"]),
    submitForm() {
      this.loading = true;
      // Update additional data from this stage
      this.updateRegistrationData(this.formData);

      // Combine data for submission
      const combinedData = {
        ...this.registrationData,
        ...this.formData,
      };
      console.log("combineData", combinedData);

      // Axios POST request
      axios
        .post("user/register/", combinedData)
        .then((response) => {
          // Handle success
          console.log("success");
          console.log("response", response);
          console.log("Register successful:", response.data);
          this.getAccessToken(
            this.registrationData.email,
            this.registrationData.password
          );
          this.$router.push("/SubscriptionStage2");
          this.emailError = null;
        })
        .catch((error) => {
          if (error.response && error.response.data) {
            if (
              error.response.data.email &&
              error.response.data.email.includes(
                "Un objet account avec ce champ email existe déjà."
              )
            ) {
              this.emailError = "Email already registered"; // Set the error message
            } else {
              this.emailError = "An error occurred during registration";
            }
            console.error("Register failed:", error.response.data);
          }
        })
        .finally(() => {
          // Set loading to false after the request is complete
          this.loading = false;
        });
    },
    getAccessToken(email, password) {
      axios
        .post("user/api-token/", { email, password })
        .then((response) => {
          console.log("Access Token: ", response.data.access);
          localStorage.setItem("accessToken", response.data.access);
        })
        .catch((error) => {
          if (
            error.response &&
            error.response.data &&
            error.response.data.email
          ) {
            console.log(error.response.data.email);
          } else {
            console.error(error);
          }
        });
    },
  },
};
</script>

<style scoped>
.form--width {
  width: 424px;
}

.back-button {
  width: 50%;
  height: 49px;
  padding: 12px, 20px, 12px, 20px;
  border-radius: 5px;
  border: 1px;
  background: none;
  border: 1px solid #000000;
  font-weight: 600;
  margin-right: 15px;
}

.card-base {
  width: 614px;
  height: 630.98px;
  margin-bottom: 110px;
}

.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 362px, 1246px 510px;
}
</style>
