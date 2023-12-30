<template>
    <div v-if="data.name.length > 0" class="language-card-container">
        <span class="name">{{ data.name }}</span>
        <span class="level">{{ data.level }}</span>
    </div>

</template>

<script>
export default {
  name: "LanguageCard",
  props:{
    data:{
        type:Object
    }
  }
};
</script>

<style scoped>
.language-card-container{
    display:grid;
    width:697px;
    height:106px;
    border-radius:10px;
    border:1px solid #C4C4C4;
    padding:20px;
}
span{
    font-weight:500;
    font-family:outfit;
}
.name{
    font-size:24px;
}
.level{
    font-size:16px;
}
</style>