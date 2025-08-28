

<script setup>
    const { $gsap } = useNuxtApp();
    const relicsbanner = ref(null);
    const swiper = useSwiper(relicsbanner,{
        slidesPerView: 1,
        speed: 600,
        effect: 'fade',
        breakpoints: { 
            1025: {  
                slidesPerView: 1,
                
               
            }
        },
        loop: true,
        
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
    })

    onMounted(() => { 
        AOS.init();

        nextTick(() => {
            $gsap.registerPlugin(SplitText);
            let split = SplitText.create(".top-text", { type: "words, chars" });

                // now animate the characters in a staggered fashion
                $gsap.from(split.chars, {
                duration: 1, 
                y: 20,       // animate from 100px below
                autoAlpha: 0, // fade in from opacity: 0 and visibility: hidden
                stagger: 0.05, // 0.05 seconds between each
                delay: 1,
            });
        });

    });
</script>

<template>
  <div class="homepage">
    <slot />

    <!--01video Section -->
    <section class="video-top-part text-white" >
        <div  class="iframe-wrapper main-video">
          <iframe src="https://www.youtube.com/embed/8_4JRK4QkqU?autoplay=1&mute=1&vq=hd1080&loop=1&playlist=8_4JRK4QkqU" title="YouTube video player" frameborder="0" allow="autoplay" allowfullscreen sandbox="allow-same-origin allow-scripts allow-popups allow-forms"></iframe>
        </div>
        <div class="top-title" >
            <div class="top-logo">logo</div>
            <div class="top-text">WE CREATE <br>AMAZING <br> <span class="special-bottom-line">DIGITAL EXPERIENCES</span></div>
        </div>
        
        <button class="scroll-btn">TASTE US NOW!</button>
    </section>

    <!-- 02About Section -->
    <section class="about" >
      <div class="container text-center" >
        <h2 class="text-center " data-aos="fade-up">ABOUT DIGISALAD</h2>
        <div class="row align-items-center" >
            <div class="col">
                  <div  class="iframe-wrapper" data-aos="zoom-in-up">
                      <iframe src="https://www.youtube.com/embed/IeIRJ9jZ5Ro?si=9Lc0l5vvAT8C71qd" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                  </div>  
            </div>
        </div>        
        <div class="row justify-content-center align-items-center text-center" data-aos="fade-up">
            <div class="col">
              <p>Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare. Phasellus at semper turpis. Nunc eu tellus tortor. Etiam at condimentum nisl, vitae sagittis orci. Donec id dignissim nunc. Donec elit ante, eleifend a dolor et, venenatis facilisis dolor. In feugiat orci odio, sed lacinia sem elementum quis. Aliquam consectetur, eros et vulputate euismod, nunc leo tempor lacus, ac rhoncus neque eros nec lacus. Cras lobortis molestie faucibus.</p>
              <button class="btn btn-outline-primary">VIEW MORE</button>    
            </div>    
        </div>      
      </div>
    </section>

    <!-- 03Awards Section -->
    <section class="awards" data-aos="fade-left">
        <div class="container text-left">
          
          <div class="row ">
              <div class="col-12 col-md-5">
                  <h2 class="">AWARDS</h2>
                
                  <p>Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare. Phasellus at semper turpis. Nunc eu tellus tortor. Etiam at condimentum nisl, vitae sagittis orci. Donec id dignissim nunc. </p>
              </div>
              <div class="col-12 col-md-6">
                    <div class="logo-four-box">
                        <img src="~/assets/image/part3-logo.png">
                        <img src="~/assets/image/part3-logo.png">
                        <img src="~/assets/image/part3-logo.png">
                        <img src="~/assets/image/part3-logo.png">
                    </div>
              </div>    
          </div>
        </div>
    </section>

    <!-- 04Services Section -->
    <section class="services text-white">
      <div class="container text-center" data-aos="fade-up">
        <h2 class="text-center purple">OUR INGREDIENTS</h2>
        <p>Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare. Phasellus at semper turpis. Nunc eu tellus tortor. Etiam at condimentum nisl, vitae sagittis orci. Donec id dignissim nunc. Donec elit ante, eleifend a dolor et, venenatis facilisis dolor. In feugiat orci odio, sed lacinia sem elementum quis. Aliquam consectetur, eros et vulputate euismod, nunc leo tempor lacus, ac rhoncus neque eros nec lacus. Cras lobortis molestie faucibus.</p>
          <button class="btn btn-outline-success">VIEW MORE</button>
          <div class="services-none-box row g-4 row-cols-1 row-cols-md-3 text-center">
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services01.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services02.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services03.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services04.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services05.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services06.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services07.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services08.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>
              <div class="col" data-aos="zoom-in">
                    <div class="services-box">
                      <div class="img-box">
                          <img src="~/assets/image/services09.svg">
                      </div>
                      <div class="services-content">
                          <div class="services-title">UX Design</div>
                          <div class="services-text">
                              Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare.
                          </div>
                          <a href="#" class="services-btn">VIEW MORE</a>
                      </div>
                    </div>
              </div>                                       
        </div>
        <div class="row  g-4 text-center">
            <p class="special-bottom-line yellow">VIEW MORE DIGISALAD’S INGRADIENTS</p>
        </div>

      </div>
    </section>

    <!-- 05Testimonials Section -->
    <section class="people  text-white" >
      <div class="container text-center people-box" data-aos="fade-right">
          <div class="row justify-content-center align-items-center">
            <div class="col-12 col-md people-left justify-content-center align-items-center">
                <div class="people-img"></div>
                <div class="people-name">Tony Ng</div>
                <div class="people-small-text">Founder & Creative Director</div>
            </div>
            <div class="col-12 col-md-8 people-right">
                <div class="people-content">
                    <div class="decorate-img-box"></div>        
                    <div class="people-right-text">
                        A great digital work isn’t about designing beautiful pages purely. It is about context - how do we deliver the <span class="color-yellow">right experience to the right person at the right time.</span> The most important thing is that your work can engage customers at anytime, anywhere and let users experience an entire amazing digital journey.
                    </div>                      
                </div>
            </div>
        </div>

      </div>
    </section>

    <!-- Brand Logos Section -->
    <section class="brands">
      <div class="container text-center" >
        <h2 class="" data-aos="zoom-in-up">OUR BRAND EXPERIENCE</h2>
        <div class="row g-3 justify-content-center align-items-center" data-aos="zoom-in-up">
            <p>Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare. Phasellus at semper turpis. Nunc eu tellus tortor. Etiam at condimentum nisl, vitae sagittis orci. Donec id dignissim nunc. Donec elit ante, eleifend a dolor et, venenatis facilisis dolor. In feugiat orci odio, sed lacinia sem elementum quis. Aliquam consectetur, eros et vulputate euismod, nunc leo tempor lacus, ac rhoncus neque eros nec lacus. Cras lobortis molestie faucibus.</p>
            <img src="~/assets/image/part6-pic.png">
          </div>
      </div>
    </section>

    <!-- Project Showcase Section -->
    <section class="projects bg-light">
      
        <div class="project-banner-box">
            
            <swiper-container 
              ref="relicsbanner" 
                 effect="fade"
              :loop="true"
                :autoplay="{
                    delay: 5000,
                    disableOnInteraction: true,
                }"        
            
                  navigation-next-el=".next-button-project"
                  navigation-prev-el=".prev-button-project"
            >
                    <swiper-slide>
                        <div class="one-project"> 
                          <div class="project-bd" style="background-image: url('/image/part7-banner.png');" ></div>
                          
                          <div class="container ">   
                              <div class="row">
                                  <div class="col-12 col-md" data-aos="zoom-out-right">
                                      <div class="project-banner">
                                          <img src="~/assets/image/part7-banner.png">
                                      </div>
                                      <a href="#" class="btn btn-outline-primary">VIEW PROJECT</a>
                                  </div>
                                  <div class="col-12 col-md" data-aos="zoom-out-left">
                                      <div class="project-content-box  text-left">
                                           <div class="project-small-world">HIGHLIGHTED SHOWCASE</div>
                                            <div class="project-title h2-fack special-bottom-line">LP CLUB MOBILE APP</div>
                                            <div class="project-content">Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare. Phasellus at semper turpis. Nunc eu tellus tortor. Etiam at condimentum nisl, vitae sagittis orci. Donec id dignissim nunc. Donec elit ante, eleifend a dolor et, venenatis facilisis dolor. In feugiat orci odio, sed lacinia sem elementum quis. Aliquam consectetur, eros et vulputate euismod, nunc leo tempor lacus, ac rhoncus neque eros nec lacus. Cras lobortis molestie faucibus.</div>
                                      </div>
                                     
                                  </div>
                              </div>
                          </div>   
                        </div>
                    </swiper-slide>   
                    <swiper-slide>
                        <div class="one-project"> 
                          <div class="project-bd" style="background-image: url('/image/part7-banner02.png');" ></div>
                          
                          <div class="container ">   
                              <div class="row">
                                  <div class="col-12 col-md">
                                      <div class="project-banner">
                                          <img src="~/assets/image/part7-banner02.png">
                                      </div>
                                      <a href="#" class="btn btn-outline-primary">VIEW PROJECT</a>
                                  </div>
                                  <div class="col-12 col-md">
                                      <div class="project-content-box  text-left">
                                           <div class="project-small-world">HIGHLIGHTED SHOWCASE</div>
                                            <div class="project-title h2-fack">LP CLUB MOBILE APP2</div>
                                            <div class="project-content">Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare. Phasellus at semper turpis. Nunc eu tellus tortor. Etiam at condimentum nisl, vitae sagittis orci. Donec id dignissim nunc. Donec elit ante, eleifend a dolor et, venenatis facilisis dolor. In feugiat orci odio, sed lacinia sem elementum quis. Aliquam consectetur, eros et vulputate euismod, nunc leo tempor lacus, ac rhoncus neque eros nec lacus. Cras lobortis molestie faucibus.</div>
                                      </div>
                                     
                                  </div>
                              </div>
                          </div>   
                        </div>
                    </swiper-slide>   
                    <swiper-slide>
                        <div class="one-project"> 
                          <div class="project-bd" style="background-image: url('/image/part7-banner03.png');" ></div>
                          
                          <div class="container ">   
                              <div class="row">
                                  <div class="col-12 col-md">
                                      <div class="project-banner">
                                          <img src="~/assets/image/part7-banner03.png">
                                      </div>
                                      <a href="#" class="btn btn-outline-primary">VIEW PROJECT</a>
                                  </div>
                                  <div class="col-12 col-md">
                                      <div class="project-content-box  text-left">
                                           <div class="project-small-world">HIGHLIGHTED SHOWCASE</div>
                                            <div class="project-title h2-fack">LP CLUB MOBILE APP3</div>
                                            <div class="project-content">Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare. Phasellus at semper turpis. Nunc eu tellus tortor. Etiam at condimentum nisl, vitae sagittis orci. Donec id dignissim nunc. Donec elit ante, eleifend a dolor et, venenatis facilisis dolor. In feugiat orci odio, sed lacinia sem elementum quis. Aliquam consectetur, eros et vulputate euismod, nunc leo tempor lacus, ac rhoncus neque eros nec lacus. Cras lobortis molestie faucibus.</div>
                                      </div>
                                     
                                  </div>
                              </div>
                          </div>   
                        </div>
                    </swiper-slide>   
                    <swiper-slide>
                        <div class="one-project"> 
                          <div class="project-bd" style="background-image: url('/image/part7-banner04.png');" ></div>
                          
                          <div class="container ">   
                              <div class="row">
                                  <div class="col-12 col-md">
                                      <div class="project-banner">
                                          <img src="~/assets/image/part7-banner04.png">
                                      </div>
                                      <a href="#" class="btn btn-outline-primary">VIEW PROJECT</a>
                                  </div>
                                  <div class="col-12 col-md">
                                      <div class="project-content-box  text-left">
                                           <div class="project-small-world">HIGHLIGHTED SHOWCASE</div>
                                            <div class="project-title h2-fack">LP CLUB MOBILE APP4</div>
                                            <div class="project-content">Cras quis nulla commodo, aliquam lectus sed, blandit augue. Cras ullamcorper bibendum bibendum. Duis tincidunt urna non pretium porta. Nam condimentum vitae ligula vel ornare. Phasellus at semper turpis. Nunc eu tellus tortor. Etiam at condimentum nisl, vitae sagittis orci. Donec id dignissim nunc. Donec elit ante, eleifend a dolor et, venenatis facilisis dolor. In feugiat orci odio, sed lacinia sem elementum quis. Aliquam consectetur, eros et vulputate euismod, nunc leo tempor lacus, ac rhoncus neque eros nec lacus. Cras lobortis molestie faucibus.</div>
                                      </div>
                                     
                                  </div>
                              </div>
                          </div>   
                        </div>
                    </swiper-slide>                       
                    
            </swiper-container>
            
            
            <div class="project-btns ">
                <div class="container ">
                    <button class="prev-button-project">上一張</button>
                    <button class="next-button-project">下一張</button>
                </div>
                
            </div>
       


            
                    
        </div>
      
    </section>




  </div>
</template>




<style lang="scss">
    section{
      padding: 100px 0;
        &.video-top-part{
            position: relative;
            height: 100vh;
            width: 100%;
            overflow: hidden;
            border-radius: 0 0 50px 50px;
            .iframe-wrapper {
                position: relative;
                display: block;
                width: 100%;
                height: 0;
                padding-bottom: 60%;
                overflow: hidden;
                margin-top: -30vh;
                @media screen and (max-width: 768px) {
                    padding-bottom: 150%;
                    width: 267%;
                    margin-top: -100px;
                }
                iframe ,video{
                    position: absolute;
                    top: 0;
                    left: 0;
                    bottom: 0;
                    right: 0;
                    float: none;
                    width: 100% !important;
                    height: 100% !important;
                    -o-object-fit: cover;
                    object-fit: cover;
                }   
            }            
            .top-title{
                position: absolute;
                z-index: 5;
                top:170px;
                left: 250px;
                @media screen and (max-width: 768px) {
                    left: 30px;
                    top:100px;
                } 
                .top-logo{
                    margin-bottom: 30px;
                    position: relative;
                    display: block;
                    width: 200px;
                    height: 88px;
                    font-size: 0;
                    background-size: cover;
                    background-position: center;                  
                    background-image: url("/image/logo-white.png");
                    @media screen and (max-width: 768px) {
                        margin-bottom: 15px;
                        position: relative;
                        display: block;
                        width: 185px;
                        height: 80px;
                    } 
                }
                .top-text{
                    font-size: 38px;
                    line-height: 45px;
                    font-weight: 700;
                    letter-spacing: 9.17px;
                    font-family:"proxima-nova";
                    @media screen and (max-width: 768px) {
                        font-size: 20px;
                        line-height: 30px;
                        letter-spacing: 7.8px;
                    }                    
                }
            }
            .scroll-btn{
                position: absolute;
                width: 200px;
                left: 0;
                margin-left: calc(50% - 100px);
                color: #fff;
                font-family:"proxima-nova";
                font-weight: 700;
                font-size: 14px;
                line-height: 100%;
                letter-spacing: 2px;
                text-transform: uppercase;
                bottom: 0;
                margin-bottom: 60px;
                @media screen and (max-width: 768px) {
                    margin-bottom: 85px;
                }                   
                &::before{
                    content: '';
                    display: block;
                    width: 60px;
                    height: 60px;
                    margin: auto;
                    margin-bottom: 20px;  
                    background-size: 100%;   
                    background-position: center;                 
                    background-image: url('/image/scroll-icon.png');
                }
                &::after{
                    content: "";
                    position: absolute;
                    display: inline-block;
                    bottom: 0;
                    left: 0;
                    width: 1px;
                    height: 120px;
                    margin: auto;
                    margin-left: 100px;
                    margin-bottom: -140px;
                    background-color: #fff;
                    @media screen and (max-width: 768px) {
                        background-color: #000;
                    }                      
                }
            }
        }
        &.about{
            background-color: #F2F2F2;

        }
        &.awards{
            //transform:translateY(50%);
            margin-left: 100PX;
            background-color: #fff;
            width: calc(100% - 100px);
            position: relative;
            z-index: 2;
            height: 400px;
            border-radius: 50px 0px 0px 50px;
            @media screen and (max-width: 768px) {
                margin-left: 50px;
                width: calc(100% - 50px);
               height: auto;
               padding: 30px  20PX;
            }               
            .logo-four-box{
                display: flex;
                flex-flow: wrap;
                width: 600px;
                @media screen and (max-width: 768px) {
                   width: 100%;
                }   
                img{
                    max-width: 280px;
                    @media screen and (max-width: 768px) {
                        max-width: 50%;
                    }                       
                }
            }
        }
        &.services{
            background-color: #26C6D0;
            padding-bottom: 400px;
            border-radius: 0px 0px 50px 0px;
            position: relative;
              &::before{
                  content: "";
                  position: absolute;
                  width: 100%;
                  height: 200px;
                  background-color: #26C6D0;
                  z-index: 1;
                  left: 0;
                  top: 0;
                  right: 0;
                  margin-top: -200px;
                  border-radius: 50px 0px 50px 0px;
            }
            .services-none-box{
                margin-top: 85px;
            }
            .services-box{
              display: flex;
              align-items: center;
              flex-flow: column;
              margin-bottom: 60px;
                .img-box{
                      width: 100px;
                      height: 100px;
                      background-color: #fff;
                      border-radius: 50%;
                      margin-bottom: 20px;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      img{
                          max-height: 70px;
                          max-width: 80px;
                      }
                }
                .services-content{
                    .services-title{
                        font-family:"proxima-nova";
                        font-weight: 700;
                        font-size: 20px;
                        line-height: 100%;
                        letter-spacing: 2px;
                        text-align: center;
                        vertical-align: middle;
                        text-transform: uppercase;
                        margin-bottom: 15px;
                    }
                    .services-text{
                        font-family:"proxima-nova";
                        font-weight: 400;
                        font-size: 16px;
                        line-height: 28px;
                        letter-spacing: 1px;
                        text-align: center;

                    }
                    .services-btn{
                      display: inline-block;
                      margin-top: 20px;
                        font-weight: 700;
                        font-size: 14px;
                        line-height: 100%;
                        letter-spacing: 2.22px;
                        border: 2px solid #fff;
                        border-radius: 50px;
                        padding: 20px 30px;
                        color: #fff;
                        text-decoration: none;
                    }
                }
            }
        }
        &.people{
            width: calc(100% - 100px);
            border-radius: 0 50px 50px 50px;
            transform:translateY(-300px);
            height: 500px;
            background-image: url('/image/part5-bd.png');    
            background-repeat: no-repeat; 
            background-size: cover;
            @media screen and (max-width: 768px) {
                width: calc(100% - 50px);
                height: auto;
                padding: 40px 15px;
            }               
            .people-box{
                .people-left{
                  text-align: center;
                  display: flex;
                  flex-flow: column;
                  align-items: center;
                    .people-img{
                      width: 200px;
                      height: 200px;
                      border-radius: 50%;
                       background-image: url('/image/part5-people.jpg');
                       background-repeat: no-repeat;  
                       background-position: center;
                       background-size: cover;
                       overflow: hidden;
                       margin-bottom: 40px;
                    }
                    .people-name{
                        font-family:"proxima-nova";
                        font-weight: 700;
                        font-size: 20px;
                        line-height: 100%;
                        letter-spacing: 2px;
                        text-align: center;
                        text-transform: uppercase;
                        margin-bottom: 10px;
                    }
                    .people-small-text{
                        font-family:"proxima-nova";
                        font-weight: 400;
                        font-size: 16px;
                        line-height: 100%;
                        letter-spacing: 2px;
                        text-align: center;
                        font-style:italic;

                    }
                }
                .people-right{
                    @media screen and (max-width: 768px) {
                        margin-top: 20px;
                    }     
                    .people-content{
                      text-align: center;
                      display: flex;
                      flex-flow: column;
                      align-items: center;                         
                        .decorate-img-box{
                            width: 90px;
                            height: 90px;
                            background-image: url('/image/decorate-img.svg');
                            background-repeat: no-repeat;  
                            background-position: center;
                            background-size: cover;
                        }
                        .people-right-text{
                            font-family:"proxima-nova";
                            font-weight: 400;
                            font-size: 22px;
                            line-height: 48px;
                            letter-spacing: 2px;
                            @media screen and (max-width: 768px) {
                                line-height: 35px;
                                font-size: 20px;
                            }    
                        }
                    }
                }
            }
        }
        &.brands{
            margin-top: -300px;
        }
        &.projects{
          padding: 0;
          position: relative;
          border-radius: 0 0 50px 50px ;
          overflow: hidden;
          background-color: #fff;
            .project-banner-box{
                position: relative;
            }
            .project-bd{
              height: 100vh;
              width: 100vw;
              background-repeat: no-repeat;
              background-size: cover;
              position: absolute;
              z-index: 0;
              filter: blur(10px);
                @media screen and (max-width: 768px) {
                    height: 100%;
                }               
              &::before{
                  content: '';
                  position: relative;
                  height: 100vh;
                  width: 100vw;
                  display: block;
                  background:rgba($color: #000000, $alpha: 0.5);
                @media screen and (max-width: 768px) {
                    height: 100%;
                }                
                }
            }
            .one-project{
                height: 100vh;
                width: 100vw;
                @media screen and (max-width: 768px) {
                    height: auto;
                }                   
            }
            .row {
                overflow-y: visible;
            }
            .col-12{
                position: relative;
                overflow-y:visible;

            }
            .btn-outline-primary{
                position: absolute;
                display: flex;
                right: 0;
                bottom: 0;
                z-index: 99;
                margin-bottom: -30px;
            }            
            .container {
                position: relative;
                z-index: 2;
                padding: 100px 0;
                overflow-y: visible;
            }
            
            .project-banner{
                position: relative;
                  width: 540px;
                  height: 0;
                  overflow: hidden;
                  border-radius: 30px;
                  margin: auto;
                  padding-bottom: 80%;
                @media screen and (max-width: 768px) {
                    width: 85%;
                    padding-bottom: 60%;

                }    

                  img{
                    position: absolute;
                    top: 0;
                    left: 0;
                    bottom: 0;
                    right: 0;
                    float: none;
                    width: 100% !important;
                    height: 100% !important;
                    -o-object-fit: cover;
                    object-fit: cover;
                  }
            }
            .project-content-box{
                padding: 65px;
                @media screen and (max-width: 768px) {
                    padding: 30px;
                    margin-top: 20PX;
                }                    
                .project-small-world{
                    font-family:"proxima-nova";
                    font-weight: 700;
                    font-size: 16px;
                    line-height: 100%;
                    letter-spacing: 2.22px;
                    margin-bottom: 20px;
                    color: #fff;
                }
                .project-title{
                    color: #fff;
                    margin-bottom: 40px;
                    @media screen and (max-width: 768px) {
                         margin-bottom: 30px;
                    }       
                }
                .project-content{
                    color: #fff;
                    font-family:"proxima-nova";
                    font-weight: 400;
                    font-size: 16px;
                    line-height: 24px;
                    letter-spacing: 1px;
                    
                }
            }
            .project-btns{
                position: absolute;
                z-index: 999;
                top: 0;
                margin-top: 30vh;
                width: 100%;
                @media screen and (max-width: 768px) {
                    width: 90%;
                    margin-top: 25%;
                    bottom: 0;
                    margin-left: 5%;
                }                    
                button{
                    font-size: 0;
                }
                .prev-button-project{
                    width: 56px;
                    height: 56px;
                    background-image: url('/image/left-arr.svg');
                    background-repeat: no-repeat;  
                    background-position: center;
                    background-size: cover;
                    margin-left: -20px;
                    @media screen and (max-width: 768px) {
                        margin-left: 0;
                    }  
                }
                .next-button-project{
                    position: absolute;
                    width: 56px;
                    height: 56px;
                    background-image: url('/image/right-arr.svg');
                    background-repeat: no-repeat;  
                    background-position: center;
                    background-size: cover;
                    right: 0;
                    z-index: 99;
                    margin-right: -20px;
                    @media screen and (max-width: 768px) {
                        margin-right: 0;
                    }  
                }
            }
        }
    }


    .swiper-pagination {
      pointer-events: all !important;
    }




</style>