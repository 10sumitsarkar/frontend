// *** Input label up when not empty start ***
let eachInput = document.querySelectorAll('.each-input input');
eachInput.forEach(function (eachInputFun) {
    eachInputFun.addEventListener('keyup', function (e) {
        let eachLabel = this.closest('.each-input');
        if (this.value == '') {
            eachLabel.querySelector('label').classList.remove('active')
        }
        else {
            eachLabel.querySelector('label').classList.add('active')
        }
    });
});
// *** Input label up when not empty start ***