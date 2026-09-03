<template>
  <div class="particle" :style="{ left: test + 'px' }">
    This is the animation.
    <button @click="show = !show">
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
              test: 0,  // Consider starting at 0
              // Remove: numFrames, r (unless you plan to use them)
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
