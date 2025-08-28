<script setup>
    import { ref, onMounted, onUnmounted } from 'vue'

    const scrollY = ref(0)

    const handleScroll = () => {
        scrollY.value = window.scrollY
    }

    onMounted(() => {
        window.addEventListener('scroll', handleScroll)
    })

    onUnmounted(() => {
        window.removeEventListener('scroll', handleScroll)
    })
    // 控制手機版選單收合
    const isOpen = ref(false)



</script>

<template>
    <div>
        <section class="loading-animate">
            <div class="center-logo">
                <img src="~/assets/image/logo-white.png" >
            </div>
        </section>

        <div class="top-menu" :class="scrollY > 800 ? ' bg-white' : 'bg-transparent'">
            <!-- Header -->
            <header>
                <a href="#" class="web-logo">logo</a>
                <div class="header-right">
                    <a href="#" class="header-btn">START YOUR PROJECT</a>
                    <button class="menu-icon" @click="isOpen = !isOpen">menu-icon</button>
                </div>
            </header>

        </div>
        <nav :class="{ current: isOpen }">
            <div class="opne-menu">
                <a href="#" class="logo-menu">logo</a>
                
                <button class="close-menu"  @click="isOpen = !isOpen">
                    x
                </button>
                <div class="six-menu grid-container">
                    <div class="left-menu">
                        <a href="#" class="grid-item menu01">
                            <div class="grid-content">
                                <div class="menu-img">
                                    <img src="~/assets/image/menu01-icon.png">
                                </div>
                                <div class="menu-text">
                                    <p>Empowering Brands</p>
                                    <div class="h2-fack">ABOUT US</div>
                                </div>
                            </div>

                        </a>
                        <a href="#" class="grid-item menu04">
                            <div class="grid-content">
                                <div class="menu-img">
                                    <img src="~/assets/image/menu04-icon.png">
                                </div>
                                <div class="menu-text">
                                    <p>Case Studies</p>
                                    <div class="h2-fack">WORKS</div>
                                </div>
                            </div>
                        </a>                             
                        
                    </div>
                    <div class="center-menu">
                        <a href="#" class="grid-item menu02">
                            <div class="grid-content">
                                <div class="menu-img">
                                    <img src="~/assets/image/menu02-icon.png">
                                </div>                                
                                <div class="menu-text">
                                    <p>Be Cool with Us</p>
                                    <div class="h2-fack">CAREERS</div>
                                </div>
                            </div>
                        </a>                               
                        <a href="#" class="grid-item menu05">
                            <div class="grid-content">
                                <div class="menu-img">
                                    <img src="~/assets/image/menu05-icon.png">
                                </div>                                  
                                <div class="menu-text">
                                    <p>Our Strategies</p>
                                    <div class="h2-fack">INSIGHTS</div>
                                </div>
                            </div>
                        </a> 
                    </div>

                    <div class="right-menu">
                        <a href="#" class="grid-item menu03">
                            <div class="grid-content">
                                <div class="menu-img">
                                    <img src="~/assets/image/menu03-icon.png">
                                </div>                                  
                                <div class="menu-text">
                                    <p>Areas of Expertise</p>
                                    <div class="h2-fack">SERVICES</div>
                                </div>
                            </div>
                        </a>
                                                        

                        <a href="#" class="grid-item menu06">
                            <div class="grid-content">
                                <div class="menu-text">
                                    <p>Start Your Journey With Us</p>
                                    <div class="h2-fack">CONTACT</div>
                                </div>
                            </div>

                        </a>                                
                    </div>

                

                    
                </div>
            </div>
        </nav>        
        <main>
            <slot />
        </main>        
    </div>
</template>


<style lang="scss">
    header{
        display: flex;
        justify-content: space-between;
        width: 100%;
    }
    .top-menu{
        height: 100px;
        width: 100vw;
        display: flex;
        position: fixed;
        left: 0;
        top: 0;
        z-index: 888;
        padding: 20px 50px 20px 80px;
        @media screen and (max-width: 1024px) {
             height: 70px;
            padding: 15px;
        }   
        .header-right{
            display: flex;
            align-items: center;
            .header-btn{
                background: linear-gradient(0deg,rgba(34, 193, 195, 1) 0%, rgba(38, 208, 168, 1) 100%);                
                color: #fff;
                padding: 8px 16px;
                border-radius: 25px;
                margin-right: 40px;
                text-decoration: none;
                
                @media screen and (max-width: 1024px) {
                    font-size: 12px;
                }                  
            }
        }
        &.bg-transparent{
            background-color: transparent;
            .web-logo{
                font-size: 0;
            }
            .menu-icon{
                position: relative;
                display: block;
                width: 32px;
                height: 32px;
                font-size: 0;
                background-size: contain;
                background-position: center;
                background-repeat: no-repeat;
                background-image: url("/image/menu-icon-white.png");                
            }
        }
        &.bg-white{
            background-color: #fff;
            .web-logo{
                position: relative;
                display: block;
                width: 120px;
                height: 53px;
                font-size: 0;
                background-size: cover;
                background-position: center;
                background-image: url("/image/logo-blue.png");
                @media screen and (max-width: 1024px) {
                    width: 95px;
                    height: 42px;
                }                  
            }     
            .menu-icon{
                position: relative;
                display: block;
                width: 32px;
                height: 32px;
                font-size: 0;
                background-size: contain;
                background-position: center;
                background-repeat: no-repeat;
                background-image: url("/image/menu-icongray.png");                
            }                   
        }
        .menu-icon{
            position: relative;
            display: block;
            width: 120px;
            height: 53px;
            font-size: 0;
            background-size: cover;
            background-position: center;
            background-image: url("/image/logo-white.png");
        }
    }
    nav{
        height: 100px;
        width: 100vw;
        background-color: #999;
        position: fixed;
        left: 0;
        top: 0;
        z-index: 0;
        opacity: 0;
        transition: opacity 0.3s ease;
        
        &.current{
            opacity: 1;
            z-index: 888;
            transition: opacity 0.3s ease;
        }
        div{
            overflow-y: visible;
        }
    }
    main{
        position: relative;
        z-index: 1;
    }
    .opne-menu{
        display: flex;
        height: 100vh;
        width: 100vw;
        background: linear-gradient(0deg, rgba(34, 193, 195, 0.9) 0%, rgba(88, 88, 128, 0.9) 100%);
        z-index: 888;
        @media screen and (max-width: 1024px) {
            overflow-y: scroll;
        }       
        
        .logo-menu{
            position: absolute;
            display: block;
            width: 140px;
            height: 62px;
            font-size: 0;
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            background-image: url("/image/logo-white.png");
            left: 0;
            top: 0;
            margin-left: 60px;
            margin-top: 40px;
            @media screen and (max-width: 1024px) {
                margin-left: 20px;
                margin-top: 20px;
                width: 120px;
                height: 52px;
            }                
        }
    }


    .close-menu {
        position: absolute;
        right: 50px;
        top: 20px;
        width: 32px;
        height: 32px;
        opacity: 1;
        border: none;
        font-size: 0;
        background-color: transparent;
        @media screen and (max-width: 1024px) {
            right: 15px;
            top: 0px;
        } 
    }
    .close-menu:hover {
    opacity: 0.8;
    }
    .close-menu:before, .close-menu:after {
        position: absolute;
        left: 15px;
        content: ' ';
        height: 33px;
        width: 2px;
        background-color: #fff;
    }
    .close-menu:before {
    transform: rotate(45deg);
    }
    .close-menu:after {
    transform: rotate(-45deg);
    }



    .grid-container {
        display: flex;
        gap: 35px;
        /* 為了視覺效果，設定容器寬度並置中 */
        width: 90%;
        max-width: 1440px;
        margin: 75px auto;  
        justify-content: center;   
        @media screen and (max-width: 1640px) {
            margin: 55px auto;  
            width: 80%;
        }     
        @media screen and (max-width: 768px) {
            flex-flow: column;
            width: 100%;
            gap: 0px;
        }                             
        .left-menu  ,.right-menu{
            width: 30%;
            display: flex;
            flex-flow: column;
            margin-top: 60px;
            @media screen and (max-width: 768px) {
                width: 90%;
                margin-top: 0px;
                flex-flow: wrap;
                margin: 5px auto;
            }               
        }
        .center-menu {
            width: 20%;
            display: flex;
            flex-flow: column;
            @media screen and (max-width: 768px) {
                width: 90%;
                margin-top: 0px;
                flex-flow: wrap;
                margin: 5px auto;
            }   
        }        
    }

    /* 針對所有格子做基礎樣式設定 */
    .grid-item {
        position: relative;
        border-radius: 20px;
        padding: 30px;
        margin-bottom: 35px;
        color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: flex-start;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        box-sizing: border-box; 
        text-decoration: none;
        @media screen and (max-width: 768px) {
            padding: 15px;
            margin-bottom: 0px;
        }          
        p{
            font-weight: 400;
            font-size: 16px;
            line-height: 100%;
            letter-spacing: 1.8px;
            margin-bottom: 10px;
                @media screen and (max-width: 768px) {
                    font-size: 11px;
                    margin-bottom: 7px;
                }            
        }
        .h2-fack{
            @media screen and (max-width: 768px) {
                font-size: 15px;
                letter-spacing: 3px;
            } 
        }
        img{
            @media screen and (max-width: 768px) {
                display: none;
            }      
        }
        &.menu01{
            padding-bottom: 40%;
            background-image: url('/image/menu01-bd.png');
            background-repeat: no-repeat;
            background-size: cover;
            display: flex;
            justify-content: center;
            @media screen and (max-width: 768px) {
                padding-bottom: 30%;
                width: 50%;
            } 
            .grid-content{
                position: absolute;
                display: flex;
                bottom: 0;
                margin-bottom: 15%;
                .menu-img{
                    margin-right: 20px;
                    @media screen and (max-width: 768px) {
                        margin-right: 0;
                    } 
                }
            }
        }
        &.menu02{
            padding-bottom: 120%;
            background-image: url('/image/menu02-bd.png');    
            background-repeat: no-repeat;
            background-size: cover;
            @media screen and (max-width: 768px) {
                padding-bottom: 30%;
                width: 50%;
            } 
            .grid-content{
                position: absolute;
                bottom: 0;
                margin-bottom: 30px;
                .menu-img{
                    margin-bottom: 20px;
                    @media screen and (max-width: 768px) {
                        margin-bottom: 20px;
                    } 
                }
            }                    
        }   
        &.menu03{
            padding-bottom: 60%;
            background-image: url('/image/menu03-bd.png');
            background-repeat: no-repeat;
            background-size: cover;   
            @media screen and (max-width: 768px) {
                padding-bottom: 30%;
                width: 50%;
            }  
            .grid-content{
                position: absolute;
                bottom: 0;
                margin-bottom: 30px;
                .menu-img{
                    margin-bottom: 20px;
                }
            }                       
        }        
        &.menu04{
            padding-bottom: 60%;
            background-image: url('/image/menu04-bd.png');
            background-repeat: no-repeat;
            background-size: cover;   
            @media screen and (max-width: 768px) {
                padding-bottom: 30%;
                width: 50%;
            }  
            .grid-content{
                display: flex;
                position: absolute;
                bottom: 0;
                margin-bottom: 30px;
                .menu-img{
                    margin-right: 20px;
                    @media screen and (max-width: 768px) {
                        margin-right: 0px;
                    } 
                }
            }                          
        }     
        &.menu05{
            padding-bottom: 70%;
            background-image: url('/image/menu05-bd.png');
            background-repeat: no-repeat;
            background-size: cover;   
            @media screen and (max-width: 768px) {
                padding-bottom: 30%;
                width: 50%;
            }   
            .grid-content{
                position: absolute;
                bottom: 0;
                margin-bottom: 30px;
                .menu-img{
                    margin-bottom: 20px;
                }
            }                          
        }       
        &.menu06{
            padding-bottom: 40%;
            background-color: #fff;
            @media screen and (max-width: 768px) {
                padding-bottom: 30%;
                width: 50%;
            }  
            .grid-content{
                position: absolute;
                bottom: 0;
                margin-bottom: 15%;
            }  
            p{
                color: #000;
            }
            .h2-fack{
                color: #26C6D0;
            }
        }                             
    }


    .loading-animate{
    //background-color: #fff;
    position: fixed;
    z-index: 9999;
    height: 100vh;
    width: 100vw;
    top: 0;
    left: 0;
    bottom: 0;


    background-image:linear-gradient( 140deg,rgba(34, 193, 195, 1),rgba(38, 208, 168, 1),#2980b9,rgba(34, 193, 195, 1),#ffffff);
    background-size:400%;
    animation:beginani 2s;
    animation-iteration-count: 1;
    animation-fill-mode :forwards;  
    /*animation: fade-out 1s ;*/
    @keyframes beginani{
    0%{
        background-position:0% 50%;
        opacity: 1;
        height: 100vh;   
    }
    50%{
        background-position:100% 50%;
        opacity: 1;
    }
    99% {
        height: 100vh;
        visibility:visible;
    }
    100%{
        background-position:0% 50%;

        opacity: 0;
        height: 0;
        visibility: hidden;
    }
    }

    .center-logo{
        width: 50vh;
        display: block;
        position: relative;
        left: 50%;
        margin-left: calc(-25vh);
        margin-top: 20vh;
        img{
            width: 100%;
        }
    }
    


    }


    @keyframes fade-out {
    0% {
        opacity: 1;
        height: 100vh;
    }  
    40% {
        opacity: 1;
    }  
    99% {
        height: 100vh;
        visibility:visible;
    }
    100% {
        opacity: 0;
        height: 0;
        visibility: hidden;
    }  
    }
    @keyframes fade-in {
        0% {
            opacity: 0;
        }  
        100% {
            opacity: 1;
        }  
    }


</style>