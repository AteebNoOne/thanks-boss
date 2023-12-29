<template>
  <div>
    <label>{{ label }}</label>
    <input
      v-model="internalValue"
      type="text"
      :placeholder="placeholder"
      @input="returnInput"
    />
  </div>
</template>

<script>
export default {
  name: "InputBox",
  props: {
    label: {
      type: String,
    },
    value: {
      type: String,
    },
    placeholder: {
      type: String,
    },
    type: {
      type: String,
    },
  },
  data() {
    return {
      internalValue: this.value,
    };
  },
  watch: {
    value(newValue) {
      this.internalValue = newValue;
    },
  },
  methods: {
    returnInput() {
      this.$emit("update:value", this.internalValue);
    },
  },
};
</script>

<style scoped>
.input-container {
  display: block;
}

label {
  font-size: 18px;
  font-weight: 600;
  font-family: Outfit;
}

input {
  width: 345px;
  height: 49px;
  border-radius: 5px;
  padding: 20px;
  border: 1px solid #c4c4c4;
}
</style>
