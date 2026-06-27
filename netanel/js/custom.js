// *** Mobile side navbar start ***
let mobBars = document.getElementById("mobBars");
let mobNavbar = document.getElementById("mobNavbar");
let closeNavbar = document.getElementById("closeNavbar");
mobBars.addEventListener("click", () => {
  mobNavbar.classList.add("show-navbar");
});
closeNavbar.addEventListener("click", () => {
  mobNavbar.classList.remove("show-navbar");
});
// $(function () {
//   $(window).scroll(function () {
//     if ($(window).scrollTop() > 135) {
//       $('.top-nav-div').addClass("sticky");
//       $('#backToTopBtn').show();
//     }
//     else {
//       $('.top-nav-div').removeClass("sticky");
//       $('#backToTopBtn').hide();
//     }
//   });
// });
// *** Mobile side navbar end ***

// *** Input label up when not empty start ***

let eachInput = document.querySelectorAll('.each-auth-input-div input');
eachInput.forEach(function (eachInputFun) {
  eachInputFun.addEventListener('keyup', function (e) {
    let eachLabel = this.closest('.each-auth-input-div');
    if (this.value == '') {
      eachLabel.querySelector('label').classList.remove('active')
    }
    else {
      eachLabel.querySelector('label').classList.add('active')
    }
  });
});
// *** Input label up when not empty start ***

// *** show hide password field start ***
var clearAllInputs = document.querySelectorAll('.inputEyeIcon');
clearAllInputs.forEach(function (clearEachInputs) {
  clearEachInputs.addEventListener('click', function (e) {
    var inputAll = this.parentElement.querySelector('input');
    if (inputAll.type === "password") {
      inputAll.type = "text";
      this.innerText = "Hide"
    } else {
      inputAll.type = "password";
      this.innerText = "Show"
    }
  })
});
// *** show hide password field end ***

