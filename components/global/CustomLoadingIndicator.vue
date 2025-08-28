<script setup>


  const isLoading = ref(false);
  const isOut = ref(true);
  const indexnone = ref(true);



</script>

<template>

  <div class="loading-indicator" :class="{ 'show': isLoading ,'out': isOut  }" v-show="indexnone" >
    
        <div class="loading-main">
            <div class="loading-logo">
                <img src="~/assets/image/logo-blue.png" >
            </div>
        </div>
  </div>

</template>

<style lang="scss" scoped>
  .loading-indicator {
      height: 100vh;
      width: 100vw;
      position: fixed;
      top: 0;
      left: 0;
      opacity: 0;
      z-index: 20;
      transition: opacity  0.5s ease-in-out;
              .loading-main{
              height: 100vh;
              width: 100vw;
              background: #fff;
              display: flex;
              align-items: center;
              justify-content: center;
              transition: opacity  0.5s ease-in-out;
                .loading-logo{
                    width: 200px;
                    height: 200px;
                    animation: logo-bounce 0.5s ease-in infinite alternate;
                    img{
                      width: 100%;
                    }
                }
          }
      &.out{
        display: none;
      }
      &.show {
        height: 100vh;
        width: 100vw;
        opacity: 1;
        transition: opacity 0.2s ease-in-out;
          .loading-main{
              height: 100vh;
              width: 100vw;
              background: #fff;
              display: flex;
              align-items: center;
              justify-content: center;
                  .loading-logo{
                    width: 200px;
                    height: 200px;
                    animation: logo-bounce 0.5s ease-in infinite alternate;
                    img{
                      width: 100%;
                    }
                  }
          }
      }
  }
@keyframes logo-bounce {
  0% {
    -webkit-transform: translateY(0px);
            transform: translateY(0px);
  }
  100% {
    -webkit-transform: translateY(10px);
            transform: translateY(10px);
  }
}


</style>