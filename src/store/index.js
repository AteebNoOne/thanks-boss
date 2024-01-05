import { createStore } from "vuex";
import { subMenu } from "./modules/subMenu"; // Import subMenu module
import { userSubscribed } from "./modules/userSubscribed"; // Import userSubscribed module
import { userCredits } from "./modules/userCredits"; // Import userCredits module
export default createStore({
  modules: {
    subMenu,
    userSubscribed,
    userCredits
  },
  state: {
    chipCount: 0,
    selectedSubscriptionType: "Mensuel",
    selectedPaymentMode: "paypal",
    paymentSuccess: false,
    packageData: {
      description: null,
      price: null,
      credits: null,
    },
    registrationData: {
      email: "",
      password: "",
      password2: "",
      type_user: "recruiter",
      firstName: "",
      lastName: "",
      enterprise: "",
    },
    activeBreadcrumb: null,
    profiles: [
      { id: 1, imageUrl: "profile_photo_hide.png" },
      { id: 2, imageUrl: "profile_photo_2.png", name: "Julie DUONG" },
      { id: 3, imageUrl: "profile_photo_1.png", name: "Camille LEGENDRE " },

      // ... other profiles
    ],
  },
  mutations: {
    SET_REGISTRATION_DATA(state, data) {
      state.registrationData = { ...state.registrationData, ...data };
    },
    setActiveBreadcrumb(state, breadcrumb) {
      state.activeBreadcrumb = breadcrumb;
    },
    SET_SUBSCRIPTION_TYPE(state, type) {
      state.selectedSubscriptionType = type;
    },
    SET_PAYMENT_MODE(state, mode) {
      state.selectedPaymentMode = mode;
    },
    SET_PACKAGE_DATA(state, data) {
      state.packageData = data;
    },
    SET_PAYMENT_SUCCESS(state, condition) {
      state.paymentSuccess = condition;
    },
    incrementChipCount(state) {
      state.chipCount += 1;
    },
    decrementChipCount(state) {
      state.chipCount -= 1;
    },
  },
  actions: {
    updateRegistrationData({ commit }, data) {
      commit("SET_REGISTRATION_DATA", data);
    },
    setSubscriptionType({ commit }, type) {
      commit("SET_SUBSCRIPTION_TYPE", type);
    },
    setPaymentMode({ commit }, mode) {
      commit("SET_PAYMENT_MODE", mode);
    },
    setPackageData({ commit }, data) {
      commit("SET_PACKAGE_DATA", data);
    },
    setPaymentSuccess({ commit }, condition) {
      commit("SET_PAYMENT_SUCCESS", condition);
    },
    addChip({ commit }) {
      commit("incrementChipCount");
    },
    removeChip({ commit }) {
      commit("decrementChipCount");
    },
  },
  getters: {
    getSubscriptionType: (state) => state.selectedSubscriptionType,
    getChipCount: (state) => state.chipCount,
    getProfileById: (state) => (id) => {
      return state.profiles.find((profile) => profile.id === id) || {};
    },
  },
});
