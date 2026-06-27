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
$(function () {
  $(window).scroll(function () {
    if ($(window).scrollTop() > 135) {
      $('.top-nav-div').addClass("sticky");
      $('#backToTopBtn').show();
    }
    else {
      $('.top-nav-div').removeClass("sticky");
      $('#backToTopBtn').hide();
    }
  });
});
// *** Mobile side navbar end ***

// *** Input label up when not empty start ***
let eachInput = document.querySelectorAll('.each-animatted-input-div input');
eachInput.forEach(function (eachInputFun) {
  eachInputFun.addEventListener('keyup', function (e) {
    let eachLabel = this.closest('.each-animatted-input-div');
    if (this.value == '') {
      eachLabel.querySelector('label').classList.remove('active')
    }
    else {
      eachLabel.querySelector('label').classList.add('active')
    }
  });
});
// *** Input label up when not empty start ***

// *** Show hide password field Start ***
var clearAllInputs = document.querySelectorAll('.inputEyeIcon');
clearAllInputs.forEach(function (clearEachInputs) {
  clearEachInputs.addEventListener('click', function (e) {
    var inputAll = this.parentElement.querySelector('input');
    if (inputAll.type === "password") {
      inputAll.type = "text";
      this.src = "images/icons/close-eye-icon.svg";
    } else {
      inputAll.type = "password";
      this.src = "images/icons/eye-icon.svg";
    }
  })
});
// *** Show hide password field End ***

// *** Select Dropdown Start ***
selectBtn = document.querySelectorAll(".select-btn");
selectBtn.forEach((showHide) => {
  showHide.addEventListener("click", (e) =>
    e.target.closest('.select-menu').classList.toggle("active")
  );
  var allOptions = showHide.closest('.select-menu').querySelector('.options').querySelectorAll('.option');
  allOptions.forEach((option) => {
    option.addEventListener("click", (e) => {
      e.stopPropagation();
      let items = e.target.closest('.options').querySelectorAll('.option');
      items.forEach(element => {
        element.classList.remove('active');
      });
      e.target.closest('.option').classList.add('active');
      let selectedOption = option.querySelector(".option-text").innerText;
      option.closest('.select-menu').querySelector('.select-btn').querySelector('.sBtn-text').value = selectedOption;
      option.closest('.select-menu').classList.remove("active");
    });
  });
});

// Add tick which selected
let dropdowns = document.querySelectorAll('.select-menu');
dropdowns.forEach(element => {
  element.addEventListener('click', (e) => {
    dropdowns.forEach((item) => {
      if (item.className.includes('active')) {
        item.classList.remove('active')
      }
    });
    e.target.closest('.select-menu').classList.add('active')
  })
});

// Close when click outside
window.onclick = function (event) {
  if (!event.target.matches('.select-menu')) {

    var sharedowns = document.getElementsByClassName("select-menu");
    var i;
    for (i = 0; i < sharedowns.length; i++) {
      var openSelectdropdown = sharedowns[i];
      if (openSelectdropdown.classList.contains('active')) {
        openSelectdropdown.classList.remove('active');
      }
    }
  }
}
var allSelectMenus = document.querySelectorAll(".select-menu");
allSelectMenus.forEach((eachSelectMenus) => {
  eachSelectMenus.addEventListener('click', function (event) {
    event.stopPropagation();
  });
})

//Search filter Start 
var filter = document.querySelectorAll(".filter-input");
filter.forEach((eachFilterInp) => {
  eachFilterInp.onkeyup = (e) => {
    list = e.target.closest('.options').querySelectorAll(".option");
    let search = e.target.value.toLowerCase();
    for (let i of list) {
      let item = i.innerText.toLowerCase();
      if (item.indexOf(search) == -1) { i.classList.add("hide"); }
      else {
        i.classList.remove("hide");
      }
    }
  };
})
// *** Select Dropdown End ****

// *** Carousel 'showing 1-5 of 20' Start ***
$(".slider").each(function () {
  $(this).on("initialized.owl.carousel changed.owl.carousel", function (e) {
    if (!e.namespace) {
      return;
    }
    $(this).parent().find('.common-slider-heading').find(".counter").each(function () {
      var currentPage = e.relatedTarget.relative(e.item.index) + 1;
      var totalCardInCurrent = e.relatedTarget.relative(e.item.index + 4);
      var totalCard = e.item.count;

      $(this).find(".current-page").text(currentPage);
      $(this).find(".total-card-in-current").text(totalCardInCurrent);
      $(this).find(".total-card").text(totalCard);
      if (totalCard - currentPage < 4) {
        $(this).find(".total-card-in-current").text(totalCard);
      }

    })

  })
}).
  owlCarousel({
    loop: false,
    margin: 20,
    nav: true,
    items: 4,
    pagination: true,
    autoPlay: false,
    responsive: {
      0: {
        items: 1
      },
      768: {
        items: 2
      },
      992: {
        items: 3
      },
      1200: {
        items: 4
      }
    }
  });
// *** Carousel 'showing 1-5 of 20' Start ***


// *** Multi Checkbox Select Dropdown Start ***

// show hide input div
openInput = document.querySelectorAll(".add-options-div .add-para-btn");
openInput.forEach((openEachInput) => {
  openEachInput.addEventListener("click", (e) => {
    e.target.closest('.add-options-div').querySelector('.add-input-and-btn-div').style.display = 'flex'
    e.target.closest('.search-add-div').style.display = 'none';
  });

})
closeInput = document.querySelectorAll(".add-options-div .close-btn");
closeInput.forEach((closeEachInput) => {
  closeEachInput.addEventListener("click", (e) => {
    e.target.closest('.add-options-div').querySelector('.search-add-div').style.display = 'flex';
    e.target.closest('.add-input-and-btn-div').style.display = 'none';
  });
})

// close dropdown when click on another dropdown
let multiDropdowns = document.querySelectorAll('.multi-select-menu');
multiDropdowns.forEach(element => {
  element.addEventListener('click', (e) => {
    multiDropdowns.forEach((item) => {
      if (item.className.includes('active')) {
        item.classList.remove('active')
      }
    });
    e.target.closest('.multi-select-menu').classList.add('active')
  })
});

// Add option dynamacally
addOption = document.querySelectorAll(".add-options-div .add-btn");
addOption.forEach((addEachOption) => {
  addEachOption.addEventListener("click", (e) => {
    var input = e.target.closest('.add-input-and-btn-div').querySelector('input')
    var inputValue = input.value;
    var parentUl = e.target.closest('.options-main-div').querySelector('.options');
    var sameCategory = e.target.closest('.options-main-div').querySelector('.options').querySelectorAll('.option-text');
    if (inputValue !== '') {
      parentUl.innerHTML += '<li class="option"><input type="checkbox" id="' + inputValue + '" hidden><label for="' + inputValue + '" class="checkbox"></label><label for="' + inputValue + '" class="option-text">' + inputValue + '</label></li>';
      input.value = "";
    }
  });

})

// check checked box
checkedInp = document.querySelectorAll(".option input");
checkedInp.forEach((eachheckedInp) => {
  eachheckedInp.addEventListener("change", (e) => {
    var inputs = e.target.closest('.options-main-div').querySelector('.options').querySelectorAll('input');
    count = 0;
    for (var i = 0; i < inputs.length; i++) {
      if (inputs[i].type === "checkbox" && inputs[i].checked === true) {
        count++;
      }
    }
    e.target.closest('.multi-select-menu').querySelector('.multi-select-btn').querySelector('input').value = 'Selected (' + count + ')';
  });

})

// Close when click outside
window.onclick = function (event) {
  if (!event.target.matches('.select-menu')) {

    var sharedowns = document.getElementsByClassName("select-menu");
    var i;
    for (i = 0; i < sharedowns.length; i++) {
      var openSelectdropdown = sharedowns[i];
      if (openSelectdropdown.classList.contains('active')) {
        openSelectdropdown.classList.remove('active');
      }
    }
  }
  if (!event.target.matches('.multi-select-menu')) {

    var multisharedowns = document.getElementsByClassName("multi-select-menu");
    var i;
    for (i = 0; i < multisharedowns.length; i++) {
      var multiopenSelectdropdown = multisharedowns[i];
      if (multiopenSelectdropdown.classList.contains('active')) {
        multiopenSelectdropdown.classList.remove('active');
      }
    }
  }
}
var allSelectMenus = document.querySelectorAll(".multi-select-menu");
allSelectMenus.forEach((eachSelectMenus) => {
  eachSelectMenus.addEventListener('click', function (event) {
    event.stopPropagation();
  });
})

//Multi select search filter Start
var filter = document.querySelectorAll(".filter-input");
filter.forEach((eachFilterInp) => {
  eachFilterInp.onkeyup = (e) => {
    list = e.target.closest('.options-main-div').querySelectorAll(".options .option");
    let search = e.target.value.toLowerCase();
    for (let i of list) {
      let item = i.innerText.toLowerCase();
      if (item.indexOf(search) == -1) { i.classList.add("hide"); }
      else {
        i.classList.remove("hide");
      }
    }
  };
})

// *** Multi Checkbox Select Dropdown End ****