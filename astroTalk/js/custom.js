// *********Mobile Navebar Search Js *********

var mobileSearch = document.querySelector('.mobile-search-icon');

mobileSearch.addEventListener("click", function () {
    document.querySelector('.mobile-search-icon').classList.add('search-bar-mob-show');
    document.querySelector('.mobile-search-icon input').focus();
    document.querySelector('.nav-logo-div').style.visibility = "hidden";
    document.querySelector('.mobile-bar-button-div').style.visibility = "hidden";
})

var inputFocusOut = document.querySelector('.mobile-search-icon input');
inputFocusOut.addEventListener("focusout", function () {
    if (inputFocusOut.value == "") {
        document.querySelector('.mobile-search-icon').classList.remove('search-bar-mob-show');
        document.querySelector('.nav-logo-div').style.visibility = "visible";
        document.querySelector('.mobile-bar-button-div').style.visibility = "visible";
    }
    else {
        document.querySelector('.mobile-search-icon').classList.add('search-bar-mob-show');
    }
})

// *******Mode Button js**********
const nightButton = document.querySelector("#night-button");
nightButton.addEventListener("click", () => {
    document.querySelector('body').classList.toggle('dark-mode-active');
    var bodyClassName = document.querySelector('body').className;
    // Set Item
    localStorage.setItem("bodyClassName", bodyClassName);
});

// Get
var getedClass = localStorage.getItem("bodyClassName");
if (getedClass=='dark-mode-active'){
    document.querySelector('body').classList.add(getedClass);
}