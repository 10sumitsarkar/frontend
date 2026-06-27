// Multi carousel
$("#carausil-no-one").click(function (e) {
    $('#display-carousil-no-one').show();
    $('#display-main-carousil').hide();
    $('#display-carousil-no-two').hide();
    $('#display-carousil-no-three').hide();
    $('#display-carousil-no-four').hide();
    $('#display-carousil-no-five').hide();
});
$("#carausil-no-two").click(function (e) {
    $('#display-carousil-no-one').hide();
    $('#display-main-carousil').hide();
    $('#display-carousil-no-two').show();
    $('#display-carousil-no-three').hide();
    $('#display-carousil-no-four').hide();
    $('#display-carousil-no-five').hide();
});
$("#carausil-no-three").click(function (e) {
    $('#display-carousil-no-one').hide();
    $('#display-main-carousil').hide();
    $('#display-carousil-no-two').hide();
    $('#display-carousil-no-three').show();
    $('#display-carousil-no-four').hide();
    $('#display-carousil-no-five').hide();
});
$("#carausil-no-four").click(function (e) {
    $('#display-carousil-no-one').hide();
    $('#display-main-carousil').hide();
    $('#display-carousil-no-two').hide();
    $('#display-carousil-no-three').hide();
    $('#display-carousil-no-four').show();
    $('#display-carousil-no-five').hide();
});
$("#carausil-no-five").click(function (e) {
    $('#display-carousil-no-one').hide();
    $('#display-main-carousil').hide();
    $('#display-carousil-no-two').hide();
    $('#display-carousil-no-three').hide();
    $('#display-carousil-no-four').hide();
    $('#display-carousil-no-five').show();
});
$(document).ready(function () {
    $('.carousil-active-class .carausil-activation').click(function () {
        $('.carousil-active-class .carausil-activation').removeClass("active");
        $(this).addClass("active");
    });
});
// comment and offer div
$(document).ready(function () {
    $('#minimize-btn').click(function () {
        $('.all-comment-and-offer-middle-div').slideToggle("slow");
    });
});
$("#mobile-cmnt-btn").click(function (e) {
    $('#mobile-cmnt-part-section').show();
    $('#mobile-feature-part-section').hide();
});
$("#mobile-feature-btn").click(function (e) {
    $('#mobile-cmnt-part-section').hide();
    $('#mobile-feature-part-section').show();
});
$(document).ready(function () {
    $('#cmnt-feature-btn div').click(function () {
        $('#cmnt-feature-btn div').removeClass("active");
        $(this).addClass("active");
    });
});
    // sticky chat
    $(document).ready(function () {
        $('#sticky-chat-expand-btn').click(function () {
            $('#sticky-chat-expand-btn').hide("");
            $('#sticky-chat-expand-data').show("slow");
            $('.all-comment-and-offer-main-div').slideToggle("slow");
            $('.sticky-chat-overlay').addClass("active-stickyChatOverlay");

        });
        $('#sticky-chat-minimize-maximize-icon-img').click(function () {
            $('#sticky-chat-expand-data').hide("slow");
            $('.all-comment-and-offer-main-div').slideToggle("slow");
            $('.sticky-chat-overlay').removeClass("active-stickyChatOverlay");
            $('#sticky-chat-expand-btn').show("");
        });
    });
    var x = setInterval(function () {
     // desktop carousel countdown
     var carouselClassCount = document.getElementsByClassName('desktop-profile-bid-carousel').length;
     for (i = 1; i <= carouselClassCount; i++) {
         var carouselTimeDate = document.getElementById('carouseldateTime' + i).value;
         var carouseldest = new Date(carouselTimeDate).getTime();
         var carouselCrntDate = new Date().getTime();
         var carouseldiff = carouseldest - carouselCrntDate;
         var carouselHours = Math.floor(carouseldiff / (1000 * 60 * 60));
         var carouselMinuts = Math.floor((carouseldiff % (1000 * 60 * 60)) / (1000 * 60));
         var carouselSeconds = Math.floor((carouseldiff % (1000 * 60)) / 1000);
         // 
         var carouselhoursElement = document.getElementById("carouselhours" + i);
         var carouselminutsElement = document.getElementById("carouselmins" + i);
         var carouselsecondElement = document.getElementById("carouselseconds" + i);
         if (carouselHours < 10) {
             carouselhoursElement.innerHTML = '0' + carouselHours;
         } else {
             carouselhoursElement.innerHTML = carouselHours;
         }
         if (carouselMinuts < 10) {
             carouselminutsElement.innerHTML = '0' + carouselMinuts;
         } else {
             carouselminutsElement.innerHTML = carouselMinuts;
         }
         if (carouselSeconds < 10) {
             carouselsecondElement.innerHTML = '0' + carouselSeconds;
         } else {
             carouselsecondElement.innerHTML = carouselSeconds;
         }
         if (carouselHours <= 0 && carouselMinuts <= 0 && carouselSeconds <= 0) {
             carouselhoursElement.innerHTML = '0' + '0';
             carouselminutsElement.innerHTML = '0' + '0';
             carouselsecondElement.innerHTML = '0' + '0';
         }
     }
     // mobile carousel countdown
     var mobilecarouselClassCount = document.getElementsByClassName('mobile-profile-bid-carousel').length;
     for (i = 1; i <= mobilecarouselClassCount; i++) {
         var mobilecarouselTimeDate = document.getElementById('mobilecarouseldateTime' + i).value;
         var mobilecarouseldest = new Date(mobilecarouselTimeDate).getTime();
         var mobilecarouselCrntDate = new Date().getTime();
         var mobilecarouseldiff = mobilecarouseldest - mobilecarouselCrntDate;
         var mobilecarouselHours = Math.floor(mobilecarouseldiff / (1000 * 60 * 60));
         var mobilecarouselMinuts = Math.floor((mobilecarouseldiff % (1000 * 60 * 60)) / (1000 * 60));
         var mobilecarouselSeconds = Math.floor((mobilecarouseldiff % (1000 * 60)) / 1000);
         // 
         var mobilecarouselhoursElement = document.getElementById("mobilecarouselhours" + i);
         var mobilecarouselminutsElement = document.getElementById("mobilecarouselmins" + i);
         var mobilecarouselsecondElement = document.getElementById("mobilecarouselseconds" + i);
         if (mobilecarouselHours < 10) {
             mobilecarouselhoursElement.innerHTML = '0' + mobilecarouselHours;
         } else {
             mobilecarouselhoursElement.innerHTML = mobilecarouselHours;
         }
         if (mobilecarouselMinuts < 10) {
             mobilecarouselminutsElement.innerHTML = '0' + mobilecarouselMinuts;
         } else {
             mobilecarouselminutsElement.innerHTML = mobilecarouselMinuts;
         }
         if (mobilecarouselSeconds < 10) {
             mobilecarouselsecondElement.innerHTML = '0' + mobilecarouselSeconds;
         } else {
             mobilecarouselsecondElement.innerHTML = mobilecarouselSeconds;
         }
         if (mobilecarouselHours <= 0 && mobilecarouselMinuts <= 0 && mobilecarouselSeconds <= 0) {
             mobilecarouselhoursElement.innerHTML = '0' + '0';
             mobilecarouselminutsElement.innerHTML = '0' + '0';
             mobilecarouselsecondElement.innerHTML = '0' + '0';
         }
     }
    }, 1000);    
     // Grid and list view data showing
    $("#grid-show").click(function (e) {
        $('#gridy-show').show();
        $('#listy-show').hide();
    });
    $('#list-show').click(function (e) {
        $('#listy-show').show();
        $('#gridy-show').hide();
    });

    // Grid and list view switch active
    $('.buttons button').click(function () {
        $('.buttons button').removeClass("active");
        $(this).addClass("active");
    });
    // scroller buttons active
    $('#scroller select').click(function () {
        $('#scroller select').removeClass("active");
        $(this).addClass("active");
    });

    // ending soon modal showing through select tag
    $('#endingSoon').change(function () {
        var title = $(this).val();
        if (title == 1) {
            $('.closestToMe').modal('show');
        }
    });
     // Grid See more Button Js
     $(".loadMoreGrid").click(function (e) {
        $(".HideDivToSeeMoreGrid:hidden").slice(0, 8).fadeIn();
        if($(".HideDivToSeeMoreGrid:hidden").length < 1) $(this).fadeOut();
    })
    //   List See More Button js
    $(".loadMoreList").click(function (e) {
        $(".HideDivToSeeMoreList:hidden").slice(0, 8).fadeIn();
        if($(".HideDivToSeeMoreList:hidden").length < 1) $(this).fadeOut();
    })
    //user profile page desktop js
    $(document).ready(function () {
        $('.UserprofileLeftPart .activated-colmn').click(function () {
            $('.UserprofileLeftPart .activated-colmn').removeClass("active");
            $(this).addClass("active");
            if ($('.UserprofileLeftPart button').hasClass('active')) {
                $('.UserProfileRightPartCommon , .RightMsgAllDatas , .UserMsgDetails').hide();
                $('#UserProfileLeftMenus' + $(this).attr('btn-id')).show();
                $('.UserprofileLeftPartMsgBtnExpand .active').removeClass("active");
                $('.RightMyListingAllDatas').show();
            };
        });
        $('#UserprofileLeftPartMsgColapseBtn').click(function () {
            $('#UserprofileLeftPartMsgColapseData').slideToggle("slow");
            $('#UserprofileLeftPartMyListingColapseData').hide();
        });
        $('#UserprofileLeftPartMyListingColapseBtn').click(function () {
            $('#UserprofileLeftPartMyListingColapseData').slideToggle("slow");
            $('#UserprofileLeftPartMsgColapseData').hide();
        });
        $('.CommonBtnToHideMsg-ListingMenu').click(function () {
            $('#UserprofileLeftPartMsgColapseData , #UserprofileLeftPartMyListingColapseData')
                .hide();
        });
        $('.LeftMsgAllBtns').click(function () {
            $('.UserprofileLeftPartMsgBtnExpand .active').removeClass("active");
            $(this).addClass("active");
            $('.RightMsgAllDatas , .UserProfileRightPartCommon , .UserMsgDetails').hide();
            $('#RightMsgAllData' + $(this).attr('msg-itemBtn')).show();
        });

        $('.UserMsgDetailsBtn').click(function () {
            $('.UserProfileRightPartCommon , .UserMsgDetails').hide();
            $('#UserMsgDetails' + $(this).attr('id')).show();
        });
        $('.BackToAllMsg').click(function () {
            $('.UserProfileRightPartCommon , .UserMsgDetails').hide();
            $('#UserProfileLeftMenus2').show();
        });
        $('.LeftMyListingAllBtns').click(function () {
            $('.UserprofileLeftPartMsgBtnExpand .active').removeClass("active");
            $(this).addClass("active");
            $('.RightMyListingAllDatas').hide();
            $('#RightMyListingAllData' + $(this).attr('MyListing-itemBtn')).show();
        });
    });
    //user profile page mobile js
    $('.UserprofileTopPart a .commonCLsForTopSection').click(function () {
        $('.UserprofileTopPart a .commonCLsForTopSection').removeClass("active");
        $(this).addClass("active");
        if ($('.UserprofileTopPart a button').hasClass('active')) {
            $('.MobUserProfileDataCol').hide();
            $('.MobUserReqstCls').hide();
            $('.MobUserMsgDetails').hide();
            $('#MobUserProfileData' + $(this).attr('MobTop-itemBtn')).show();
        };
        if ($('.MobMsgTopBtn').hasClass('active')) {
            $('#UserprofileTopPartMsgBtnExpand').show();
            $('.MobMsgTopBtn').css('border-radius', '10px 10px 0px 0px');
            $('.overlaydiv').css('display', 'block');
            $('.MsgMainDivPart').css('z-index', '3')

        } else {
            $('#UserprofileTopPartMsgBtnExpand').hide();
            $('.MobMsgTopBtn').css('border-radius', '10px 10px 10px 10px');
            $('.MsgMainDivPart').css('z-index', '0')
        }
        if ($('.MobListingTopBtn').hasClass('active')) {
            $('#UserprofileTopPartListingBtnExpand').show();
            $('.MobListingTopBtn').css('border-radius', '10px 10px 0px 0px');
            $('.overlaydiv').css('display', 'block');
            $('.ListingMainDivPart').css('z-index', '3')
        } else {
            $('#UserprofileTopPartListingBtnExpand').hide();
            $('.MobListingTopBtn').css('border-radius', '10px 10px 10px 10px');
            $('.ListingMainDivPart').css('z-index', '0')
        }
    });
    $('.overlaydiv').click(function () {
        $('.overlaydiv').css('display', 'none');
        $('#UserprofileTopPartMsgBtnExpand').hide();
        $('#UserprofileTopPartListingBtnExpand').hide();
        $('.MobMsgTopBtn').css('border-radius', '10px 10px 10px 10px');
        $('.MobListingTopBtn').css('border-radius', '10px 10px 10px 10px');
    });
    $('.MobUserMsgDetailsBtn').click(function () {
        $('.MobUserMsgDetails').hide();
        $('.MobUserProfileDataCol').hide();
        $('#MobUserMsgDetails' + $(this).attr('MobMsgDetail')).show();
    });
    $('.MobTopMsgAllBtns').click(function () {
        $('.MobUserMsgDetails').hide();
        $('.MobUserReqstCls').hide();
        $('#MobUserMsgReqst' + $(this).attr('MobMsgId')).show();
        $('.overlaydiv').css('display', 'none');
        $('.MsgMainDivPart').css('z-index', '0')
        $('#UserprofileTopPartMsgBtnExpand').hide();
        $('.MobMsgTopBtn').css('border-radius', '10px 10px 10px 10px');
        $('.MobUserProfileDataCol').hide();
        $('.MobUserMsgDetails').hide();
    });
    $('.MobTopListAllBtns').click(function () {
        $('.CommonListSubMenuCls').hide();
        $('#ListSubMenuItemId' + $(this).attr('MobListId')).show();
        $('#UserprofileTopPartListingBtnExpand').hide();
        $('.MobListingTopBtn').css('border-radius', '10px 10px 10px 10px');
        $('.overlaydiv').css('display', 'none');
    });