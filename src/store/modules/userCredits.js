// userCredits module
export const userCredits = {
  state: {
    userCredits: 222, // Assuming this is the default state
    
  },
  getters: {
    getUserCredits: (state) => state.userCredits,
  },
  mutations: {
    setUserCredits(state, credits) {
      state.userCredits = credits;
    },
    decrementUserCredits(state, amount) {
      if (state.userCredits >= amount) {
        state.userCredits -= amount;
      } else {
        console.error("Not enough credits");
      }
    }
  },
};

// example on JobsPublishedCard
