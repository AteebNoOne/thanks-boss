// userCredits module
export const userCredits = {
  state: {
    userCredits: 2, // Assuming this is the default state
  },
  getters: {
    getUserCredits: (state) => state.userCredits,
  },
  mutations: {
    setUserCredits(state, credits) {
      state.userCredits = credits;
    },
  },
};

// example on JobsPublishedCard
