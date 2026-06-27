let engBtn = document.querySelector(".eng-btn");
let dutBtn = document.querySelector(".dut-btn");

engBtn.addEventListener("click", function () {
  engBtn.classList.add("active");
  dutBtn.classList.remove("active");
});

dutBtn.addEventListener("click", function () {
  engBtn.classList.remove("active");
  dutBtn.classList.add("active");
});

// Navbar sticky on scroll
myID = document.getElementById("nav-header");

if (screen.width < 768) {
  var myScrollFunc = function () {
    var y = window.scrollY;
    if (y > 0) {
      myID.classList.add("scroll-div");
    } else {
      myID.classList.remove("scroll-div");
    }
  };
}
window.addEventListener("scroll", myScrollFunc);

myID2 = document.getElementById("scrollable-menu");

if (screen.width > 768) {
  var myScrollFunc2 = function () {
    var m = window.scrollY;
    if (m > 325) {
      myID2.classList.add("scroll-div2");
    } else {
      myID2.classList.remove("scroll-div2");
    }
  };
}

window.addEventListener("scroll", myScrollFunc2);

// Scollable navbar
if (document.querySelector(".multi-menu-div")) {
  var scrollMainDiv = document.querySelector(".multi-menu-div ul");
  var leftPaddle = document.querySelector(".scroll-paddle-left");
  var rightPaddle = document.querySelector(".scroll-paddle-right");

  if (leftPaddle && scrollMainDiv) {
    leftPaddle.addEventListener("click", function () {
      scrollMainDiv.scrollBy(-100, 0);
    });
  }

  if (rightPaddle && scrollMainDiv) {
    rightPaddle.addEventListener("click", function () {
      scrollMainDiv.scrollBy(100, 0);
    });
  }
}
