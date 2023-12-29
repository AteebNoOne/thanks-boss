<template>
  <div class="popup" :style="getStyles('container')">
    <div class="popup-content" :style="getStyles('content')" ref="popupContent">
      <div class="collapse-view-container">
        <img
          class="warning-sign"
          src="@/assets/popups/search.svg"
          alt="Information Icon"
        />
        <div class="sign-container">
          <img
            v-if="scope === 'warning'"
            class="warning-sign"
            src="@/assets/popups/Warning.png"
            alt="Information Icon"
          />
          <img
            v-else
            class="info-sign"
            src="@/assets/popups/Info.png"
            alt="Information Icon"
          />
          
        </div>
        <h2 class="title">
          {{ title }}
        </h2>
        <div class="expand-collapse-btn">
          <img
            v-if="!expanded"
            src="@/assets/popups/expand.svg"
            alt="Expand Button"
            @click="onExpand($event)"
          />

          <img
            v-if="expanded"
            src="@/assets/popups/collapse.svg"
            alt="Collapse Button"
            @click="onExpand"
          />
        </div>
      </div>
      <div v-if="expanded" class="expand-view-container">
        <div class="description-container">
          <div v-html="description"></div>
        </div>
        <div class="button-container">
          <button @click="onAction('clicked')">Formule souscrite</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
export default {
  name: "ExpandableDialogue",
  props: {
    scope: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    onSide: {
      type: Boolean,
    },
  },
  computed: {
    ...mapGetters(['subscriptionLink'])
  },
  data() {
    return {
      expanded: false,
    };
  },

  created() {
    document.addEventListener("click", this.outsideClick);
  },

  methods: {
    
    getColor() {
      switch (this.scope) {
        case "warning":
          return "#FF6600";
        case "information":
          return "#5173D7";
        default:
          return "black";
      }
    },
    getBackgroundColor() {
      switch (this.scope) {
        case "warning":
          return "#FFF0E6";
        case "information":
          return "#E5EAF9";
        default:
          return "black";
      }
    },
    getStyles(id) {
      if (id === "container") {
        return{
            position: this.onSide ? 'relative' : 'fixed',
            background: this.onSide? 'transparent' : 'rgba(0, 0, 0, 0.5)'
        }
      }
      if (id === "content") {
        const styles = {
          border: `1px solid ${this.getColor()}`,
          background: `${this.getBackgroundColor()}`,
        };
        return styles;
      }
    },
    onExpand() {
      event.stopPropagation();
      this.expanded = !this.expanded;
    },
    onAction(action) {
      const payload = {
        action,
      };
      this.$emit("onAction", payload);
      this.$router.push(this.subscriptionLink);
    },
    outsideClick(event) {
      const popupContent = this.$refs.popupContent;
      if (popupContent && !popupContent.contains(event.target)) {
        this.$emit("outsideClick");
      }
    },
  },
};
</script>

<style scoped>
.popup {
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.popup-content {
  width: 984px;
  max-width: 1000px;
  border-radius: 20px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  padding: 20px;
  display: block;
  position: relative;
}

.info-sign,
.warning-sign {
  align-items: left;
  justify-content: center;
  margin-right: 10px;
}

.title {
  font-size: 18px;
  font-family: Outfit;
  font-weight: 700;
}

.expand-collapse-btn {
  cursor: pointer;
  position: absolute;
  right: 28px;
}

.collapse-view-container {
  display: flex;
}
.expand-view-container {
  justify-content: left;
  margin-top: 2%;
  display: block;
  padding-left: 70px;
}
.description-container {
  align-items: left;
  font-size: 18px;
  width: 825px;
}

.button-container {
  display: flex;
  margin-top: 20px;
  align-items: left;
}

.button-container button {
  border-radius: 50px;
  border: 1px solid black;
  padding: 5px 20px;
  text-align: center;
  display: inline-block;
  background-color: black;
  color: white;
  width: fit-content;
  height: 41px;
  max-width: 469px;
  margin-top: 2%;
  margin-bottom: 2%;
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
}
</style>
