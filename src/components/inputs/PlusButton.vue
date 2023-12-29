<template>
  <div class="container">
    <div class="label-container">
      <span>{{ label }}</span>
    </div>
    <div class="button-container">
      <div class="button-value">
        <span>{{ count }}</span>
      </div>
      <div class="button-clickable" @click="increment">
        <span>+</span>
      </div>
    </div>
    <div class="span-container">
      <span>{{ value }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "PlusButton",
  props: {
    label: {
      type: String,
    },
    value: {
      type: String,
    },
  },
  data(){
    return{
        count:1,
    }
  },
  methods: {
    increment(){
        this.count += 1;
    }
  },
};
</script>

<style scoped>
.container {
  width: 317px;
  height: 41px;
  display: flex;
  justify-content: space-between;
}

.label-container,
.span-container {
  margin-top: auto;
  margin-bottom: auto;
}

.label-container {
  font-size: 18px;
  font-weight: 600;
  font-family: Outfit;
}

.span-container {
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
}

.button-container {
  display: flex;
  width: 82px;
}

.button-container span {
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
  margin-top: auto;
  margin-bottom: auto;
}

.button-value {
  display: flex;
  justify-content: center;
  border: 1px solid #c4c4c4;
  border-right: none;
  border-radius: 5px 0 0 5px;
  width: 41px;
  height: 41px;
}

.button-clickable {
  display: flex;
  justify-content: center;
  border-radius: 0 5px 5px 0;
  background-color: #e0e0e0;
  width: 41px;
  height: 41px;
}
.button-clickable:hover {
  cursor: pointer;
}
</style>
