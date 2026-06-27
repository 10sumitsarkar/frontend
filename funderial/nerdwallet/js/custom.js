let mobBars = document.getElementById("mobBars");
let mobNavbar = document.getElementById("mobNavbar");
let closeNavbar = document.getElementById("closeNavbar");
mobBars.addEventListener("click", () => {
    mobNavbar.classList.add("show-navbar");
});
closeNavbar.addEventListener("click", () => {
    mobNavbar.classList.remove("show-navbar");
});
$(function(){
    $(window).scroll(function(){
        if($(window).scrollTop() > 135){
            $('.top-nav-div').addClass("sticky");
            $('#backToTopBtn').show();
        }
        else{
            $('.top-nav-div').removeClass("sticky");
            $('#backToTopBtn').hide();
          }
    });
});

