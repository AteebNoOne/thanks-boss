<template>
  <div class="experience-card-container">
    <div class="experience-info">
      <span class="exp-title">{{ data.title }}</span>
      <span class="exp-subtitle">{{ data.subtitle }}</span>
      <span>{{ data.period }}</span>
      <span v-if="data.city">{{ data.city }}</span>
      <span v-if="data.miniHeadline">{{ data.miniHeadline }}</span>
    </div>
    <div class="experience-details">
      <span
        class="exp-description"
        v-if="data.description.heading && !expanded"
      >
        {{ truncateDescription(data.description.heading) }}
        <u v-if="lengthForHeading > maxDescriptionCharacters" @click="seeMore">
          {{ expanded ? "" : "Lire plus" }}
        </u>
      </span>
      <span class="exp-description" v-else>{{ data.description.heading }}</span>
      <ul
        v-if="
          data.description.points &&
          data.description.points.length > 0 &&
          lengthForHeading < maxDescriptionCharacters &&
          !expanded
        "
      >
        <li
          v-for="(point, index) in data.description && data.description.heading
            ? truncatedPoints
            : truncatedPoints.slice(0, truncatedPoints.length - 1)"
          :key="index"
          class="exp-description"
        >
          {{ point }}
          <u
            v-if="
              shouldShowSeeMoreButton &&
              index ===
                (data.description && data.description.heading
                  ? truncatedPoints.length - 1
                  : truncatedPoints.length - 2)
            "
            @click="seeMore"
          >
            {{ expanded ? "" : "Lire plus" }}
          </u>
        </li>
      </ul>
      <ul v-else>
        <li
          v-for="(point, index) in data.description.points"
          :key="index"
          class="exp-description"
        >
          {{ point }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: "PersonalExperienceSingle",
  props: {
    data: {
      type: Object,
      default: {},
    },
  },
  data() {
    return {
      expanded: false,
      maxDescriptionCharacters: this.data.max,
      lengthForHeading: this.data.description.heading
        ? this.data.description.heading.length
        : 0,
    };
  },

  methods: {
    seeMore() {
      this.expanded = !this.expanded;
    },
    truncateDescription(description) {
      if (description.length < this.maxDescriptionCharacters) {
        this.lengthForHeading = description.length;
        return description;
      }
      if (description.length > this.maxDescriptionCharacters) {
        return description.substring(0, this.maxDescriptionCharacters) + "...";
      }
      return description;
    },

    getTotalCharactersInPoints() {
      if (Array.isArray(this.data.description.points)) {
        return this.data.description.points.reduce(
          (total, point) => total + point.length,
          0
        );
      } else {
        return this.data.description.points.length;
      }
    },
  },
  computed: {
    shouldShowSeeMoreButton() {
      if (this.data.description.heading) {
        const totalCharacters =
          this.data.description.heading.length +
          (this.data.description.points
            ? this.getTotalCharactersInPoints()
            : 0);
        return totalCharacters > this.maxDescriptionCharacters;
      }
      if (this.data.description.points) {
        const totalCharacters = this.data.description.points
          ? this.getTotalCharactersInPoints()
          : 0;
        return totalCharacters > this.maxDescriptionCharacters;
      }
    },
    truncatedPoints() {
      let truncatedPoints = "";
      let currentLength = this.lengthForHeading;

      for (const point of this.data.description.points) {
        if (currentLength + point.length <= this.maxDescriptionCharacters) {
          truncatedPoints += point;
          currentLength += point.length;
        } else {
          break;
        }
      }

      if (
        truncatedPoints.length < this.getTotalCharactersInPoints() ||
        this.lengthForHeading === 0
      ) {
        truncatedPoints += "...";
      }

      return truncatedPoints.split("\n");
    },
  },
};
</script>

<style scoped>
.experience-card-container {
  display: grid;
  grid-gap: 30px;
  padding: 20px;
  width: 697px;
  height: fit-content;
  border-radius: 10px;
  background-color: white;
  border: 1px solid #c4c4c4;
}
.experience-info {
  display: grid;
  grid-gap: 8px;
  height: 130px;
}
.experience-details {
  display: block;
}

.exp-title {
  font-size: 24px;
  font-weight: 500;
}
.exp-subtitle {
  font-weight: 500;
}
.exp-description {
  font-size: 18px;
}
span {
  font-size: 16px;
  font-weight: 300;
  font-family: Outfit;
}
li {
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
}
u {
  cursor: pointer;
}
</style>
