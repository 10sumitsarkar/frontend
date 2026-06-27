
// *** Dashboard sidebar start ***
var sidebarBtn = document.querySelectorAll('.links-heading');
sidebarBtn.forEach(function (sidebarEachBtn) {
  sidebarEachBtn.addEventListener('click', function (e) {
    this.nextElementSibling.classList.toggle("active");
    this.classList.toggle("active");
  })
});
// *** Dashboard sidebar end ***
