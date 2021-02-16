<template>
  <div v-bind:style="{position:'relative',left:test+'px'}">
    This is the animation.
  </div>
</template>

<script>
    export default {
        name: 'AnimationDisplay',
        data() {
            return {
                test: 100,
                numFrames: 100,
                r : 100
                //x : width/2 + r*cos(TWO_PI*t),
                //y : height/2 + r*sin(TWO_PI*t)
            }
        },
        methods: {
        }
    }
</script>
