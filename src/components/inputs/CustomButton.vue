<template>
  <button :style="getStyles()">{{ ButtonText }}</button>
</template>

<script>
export default {
  name: "CustomButton",
  props:{
    ButtonName:{
      type:String,
      required:true
    },
    ButtonText:{
        type:String,
        required:true
    },
    ButtonType:{
        type:String
    }
  },
  methods:{
    getStyles(){
        if(this.ButtonType === "dark"){
            return{
                backgroundColor: "black",
                color:"white"
            }
        }
    }
  }
};
</script>

<style scoped>
button {
  border: 1px solid black;
  background-color: white;
  border-radius: 50px;
  padding-left: 25px;
  padding-right: 25px;
  width: fit-content;
  height: 41px;

}
</style>
