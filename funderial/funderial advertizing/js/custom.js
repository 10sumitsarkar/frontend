// Review video area start
var vid = document.querySelectorAll('.slide-container');
vid.forEach(function (eachMainVid) {
    eachMainVid.querySelector('.video-play-button').addEventListener('click', function (e) {
        $('.video-pause-button').hide();
        $('.video-play-button').show();
        var ClassCount = document.getElementsByClassName('slide-container').length;
        for (var i = 1; i <= ClassCount; i++) {
            document.getElementById('myVideo' + i).pause();
            $('.thumb-video-pause-button[thumbAttrVideo=' + i + ']').hide();
            $('.thumb-video-play-button[thumbAttrVideo=' + i + ']').show();
        }
        this.getAttribute('attrVideo')
        var attrValue = this.getAttribute('attrVideo');
        document.getElementById('myVideo' + attrValue).play();
        if (!document.getElementById('myVideo' + attrValue).paused) {
            this.style.display = "none";
            this.previousElementSibling.style.display = "block";
            $('.thumb-video-play-button[thumbAttrVideo=' + attrValue + ']').hide();
            $('.thumb-video-pause-button[thumbAttrVideo=' + attrValue + ']').show();
        }
    })
    eachMainVid.querySelector('.video-pause-button').addEventListener('click', function (e) {
        this.getAttribute('attrVideo')
        var attrValue = this.getAttribute('attrVideo');
        document.getElementById('myVideo' + attrValue).pause();
        if (document.getElementById('myVideo' + attrValue).paused) {
            this.style.display = "none";
            this.nextElementSibling.style.display = "block";
            $('.thumb-video-play-button[thumbAttrVideo=' + attrValue + ']').show();
            $('.thumb-video-pause-button[thumbAttrVideo=' + attrValue + ']').hide();

        }
    })
})
// Thumnail Video container
var thumbVid = document.querySelectorAll('.slide-btn');
thumbVid.forEach(function (eachThumbnail) {
    eachThumbnail.querySelector('.thumb-video-play-button').addEventListener('click', function (e) {
        $('.video-pause-button').hide();
        $('.video-play-button').show();
        $('.thumb-video-pause-button').hide();
        $('.thumb-video-play-button').show();
        var ClassCount = document.getElementsByClassName('slide-container').length;
        for (var i = 1; i <= ClassCount; i++) {
            document.getElementById('myVideo' + i).pause();
        }
        var thumbAttrValue = this.getAttribute('thumbAttrVideo');
        document.getElementById('myVideo' + thumbAttrValue).play();

        if (!document.getElementById('myVideo' + thumbAttrValue).paused) {
            this.style.display = "none";
            this.previousElementSibling.style.display = "block";
            document.getElementById('myVideo' + thumbAttrValue).previousElementSibling.style.display = "none";
            document.getElementById('myVideo' + thumbAttrValue).previousElementSibling.previousElementSibling.style.display = "block";
        }
    })
    eachThumbnail.querySelector('.thumb-video-pause-button').addEventListener('click', function (e) {
        var thumbAttrValue2 = this.getAttribute('thumbAttrVideo');
        document.getElementById('myVideo' + thumbAttrValue2).pause();
        if (document.getElementById('myVideo' + thumbAttrValue2).paused) {
            this.style.display = "none";
            this.nextElementSibling.style.display = "block";
            document.getElementById('myVideo' + thumbAttrValue2).previousElementSibling.previousElementSibling.style.display = "none";
            document.getElementById('myVideo' + thumbAttrValue2).previousElementSibling.style.display = "block";
        }

    })

})
// Review video area start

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
// *** Select Dropdown End ****