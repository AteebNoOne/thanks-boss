// Submenu module
export const subMenu = {
    namespaced: true,
    state: {
        activeItem: 'Favoris' // Default active item
    },
    mutations: {
        setActiveItemSubMenu(state, item) {
            state.activeItem = item;
        }
    },
    actions: {
        setActiveItemSubMenu({ commit }, item) {
            commit('setActiveItemSubMenu', item);
        }
    },
    getters: {
        activeItem: state => state.activeItem
    }
};