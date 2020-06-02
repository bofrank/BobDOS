<template>
  <div>
    <button v-on:click="count++">You clicked me {{ count }} times.</button>
    <button v-on:click="getData">Data = {{ count }}</button>
  </div>
</template>

<script>
  const count = 0;
  export default {
    name: 'ButtonCounter',
    data() {
      return {
        heroes: [],
        count: count
      }
    },
    methods: {
      getData: function() {
        this.count = 100;
      }
    }
  }
</script>