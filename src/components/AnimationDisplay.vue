<template>
  <div class="particle" v-bind:style="{position:'relative',left:test+'px'}">
    This is the animation.
    <button v-on:click="show = !show">
      Toggle
    </button>
    <transition name="fade">
      <p v-if="show">hello</p>
    </transition>
  </div>
</template>

<script>
    export default {
        name: 'AnimationDisplay',
        data() {
            return {
                show: true,
                test: 1000,
                numFrames: 100,
                r : 100
                //x : width/2 + r*cos(TWO_PI*t),
                //y : height/2 + r*sin(TWO_PI*t)
                // use https://www.w3schools.com/cssref/tryit.asp?filename=trycss3_animation-iteration-count
            }
        },
        methods: {
        }
    }
</script>

<style> 
  .particle {
    width: 100px;
    height: 100px;
    background: #92D0B1;
    position: relative;
    animation: mymove 3s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
  }

  @keyframes mymove {
    from {left: 0px;}
    to {left: 200px;}
  }
</style>