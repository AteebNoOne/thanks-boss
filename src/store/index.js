import { createStore } from "vuex";
import { subMenu } from "./modules/subMenu"; // Import submenu module
import { userSubscribed } from "./modules/userSubscribed"; // Import submenu module
export default createStore({

  modules: {
    subMenu,
    userSubscribed
},
  state: {
    chipCount: 0,
    registrationData: {
      email: '',
      password: '',
      password2: '',
      type_user: 'recruiter',
      firstName: '',
      lastName: '',
      enterprise: '',
    },
    activeBreadcrumb: null,
    profiles: [
      { id: 1, imageUrl: 'profile_photo_hide.png' },
      { id: 2, imageUrl: 'profile_photo_2.png', name:"Julie DUONG" },
      { id: 3, imageUrl: 'profile_photo_1.png', name:"Camille LEGENDRE " },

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
    incrementChipCount(state) {
      state.chipCount += 1;
    },
    decrementChipCount(state) {
      state.chipCount -= 1;
    },
  },
  actions: {
    updateRegistrationData({ commit }, data) {
      commit('SET_REGISTRATION_DATA', data);
    },
    addChip({ commit }) {
      commit('incrementChipCount');
    },
    removeChip({ commit }) {
      commit('decrementChipCount');
    },
  },
  getters: {
    getChipCount: state => state.chipCount,
    getProfileById: (state) => (id) => {
      return state.profiles.find(profile => profile.id === id) || {};
    },
  },


});
