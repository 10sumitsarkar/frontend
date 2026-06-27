$(document).ready(function () {
    var subnav = "#nav_sub";
    $('.sub-nav').on('click', function (e) {
        e.preventDefault();
        const dtitle = $('.sub-content', this).data('title');
        const ddesc = $('.sub-content', this).data('desc');
        const dcontent = $('.sub-content', this).clone();
        $(subnav + " .offcanvas-title").html(dtitle);
        $(subnav + " .intro").html(ddesc);
        $(subnav + " .sub-menu-content").html(dcontent);
        $("#nav_sub").offcanvas('show');
    });
    $("#navOfcanvas .btn-close").on('click', function () {
        $("#nav_sub").offcanvas('hide');
        $("#navOfcanvas").offcanvas('hide');
    })
    // LISTEN FOR SUB NAV BACK BUTTON AND RESET THE OFF CANVAS CONTENT 
    $("#nav_sub .btn-close").on('click', function () {
        const subnav = $(this).data('bs-dismiss');
        $("#" + subnav).offcanvas('hide');
        $("#" + subnav + " .offcanvas-title").html('');
        $("#" + subnav + " .intro").html('');
        $("#" + subnav + " .sub-menu-content").html('');
    })
});