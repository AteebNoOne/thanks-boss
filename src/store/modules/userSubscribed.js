// userSubscribed module
export const userSubscribed = {
  state: {
    user: {
      subscriptionType: 'packPro' // Possible values: 'starter', 'packPro', 'custom'
    }
  },
  getters: {
    subscriptionLink: state => {
      switch (state.user.subscriptionType) {
        case 'starter':
          return '/FormuleStarter';
        case 'packPro':
          return '/FormuleDouble'; // Assuming this is correct for 'packPro'
        case 'custom':
          return '/FormuleDouble'; // Assuming this is a valid route for 'custom'
        default:
          return '/';
      }
    }
  }
};
