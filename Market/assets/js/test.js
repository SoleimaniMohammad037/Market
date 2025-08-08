
updatebadge();
$.post("/Home/getcat")

    .done(function (res) {

        for (var item in res) {

            $("#categ").append(

                '<div class="col-lg-3">' +
                ' <div class="prod_' + res[item].pkID + ' single-product-cat">' +
                '<span class="catimg_' + res[item].pkID + '" onclick=scrollprod(this.className) href=".collprod"><img src="' + res[item].ImagePath + '" width=200px height=110px alt="" /></span>' +
                ' <h4><span class="cath4_' + res[item].pkID + '" onclick=scrollprod(this.className) href=".collprod">' + res[item].Categories + '</span></h4>' +
                '</div>' +
                '</div>'
            )
        }
        for (var i = 0; i < 3; i++) {
            $("#categstab").append(
                '<li><a data-toggle="tab" href="#sell_' + i + '">' + res[i].Categories + '</a ></li > '
            )
        }

        $("#categ").slick({
            dots: false,
            infinite: true,
            speed: 300,
            slidesToShow: 5,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 3000,
            adaptiveHeight: false,
            prevArrow: '<span class="priv-arrow"><i class="fa fa-angle-left"></i></span>',
            nextArrow: '<span class="next-arrow"><i class="fa fa-angle-right"></i></span>',
            responsive: [
                {
                    breakpoint: 1400,
                    settings: {
                        slidesToShow: 4,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 769,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 361,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                    }
                }
            ]
        })

        $(".single-product-cat span").on("click", function (e) {
            // 1 
            e.preventDefault();

            // 2 
            const href = $(this).attr("href");
            // 3 
            $("html, body").animate({ scrollTop: $(href).offset().top }, 2000);
        });
    })

    .fail(function () {
        Swal.fire({
            title: '<strong>عملیات ناموفق</strong>',
            icon: 'error',
            html:
                'خطا در برقراری ارتباط با سرور'
        });
    })

    .always(function () {

    });

$.post("/Home/getevents")

    .done(function (res) {

        for (var item in res) {
            var spaces = res[item].Titlee.replace(/ /g, "-");
            $("#mainpage").append(

                '<div class="slider-single" style="background-image:url(' + res[item].Imagee + ');height:515px">' +
                '<div class="d-table">' +
                '<div class="slider-caption">' +
                '<h4>' + res[item].Announcement + '</h4>' +
                '<h2>' + res[item].Titlee + '</h2>' +
                '<p>' + res[item].subTitle + '</p>' +
                //'<div class="slider-product-price">' +
                //'<del>$120.00</del>' +
                //'<span>$295.00</span>' +
                //'</div>' +
                '<a href="http://emrooz.xyz/Home/Products/?name=' + res[item].pkID + '&value=' + res[item].EHashed + '" target="_blank" class="btn-common mt-43">مشاهده محصولات</a>' +
                '</div>' +
                '</div>' +
                '</div>'
            )
        }
        var mainSlider = $('#mainpage');

        mainSlider.slick({
            arrows: false,
            prevArrow: "<button type='button' class='slick-prev'><i class='fa fa-angle-left'></i></button>",
            nextArrow: "<button type='button' class='slick-next'><i class='fa fa-angle-right'></i></button>",
            autoplay: true,
            autoplaySpeed: 5000,
            dots: true,
            pauseOnFocus: false,
            pauseOnHover: false,
            fade: true,
            infinite: true,
            slidesToShow: 1,
            responsive: [
                {
                    breakpoint: 767,
                    settings: {
                        arrows: false
                    }
                },
                {
                    breakpoint: 479,
                    settings: {
                        arrows: false
                    }
                }
            ]
        });

        mainSlider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
            var sliderTitle = $('.main-slider h2');
            var currentTitle = $('.slick-current h2');
            sliderTitle.removeClass('cssanimation leDoorCloseLeft sequence');
            currentTitle.addClass('cssanimation leDoorCloseLeft sequence');
        });
        mainSlider.on('afterChange', function (event, slick, currentSlide, nextSlide) {
            var sliderTitle = $('.main-slider h2');
            var currentTitle = $('.slick-current h2');
            sliderTitle.removeClass('cssanimation leDoorCloseLeft sequence');
            currentTitle.addClass('cssanimation leDoorCloseLeft sequence');
        });
    })

    .fail(function () {
        Swal.fire({
            title: '<strong>عملیات ناموفق</strong>',
            icon: 'error',
            html:
                'خطا در برقراری ارتباط با سرور'
        });
    })

    .always(function () {

    });

$.post("/Home/highestdisc")

    .done(function (res) {
        if (res.stat == true) {
            for (var i = 0; i < Math.min(3, res.sort.length); i++) {
                var percent = Math.round(((res.sort[i].MainPrice - res.sort[i].LowerPrice) / res.sort[i].MainPrice) * 100);
                $("#sidecateg").append(
                    '<div class="banner-sm hover-effect">' +
                    '<img style="width:140px;height:140px" class="pull-right" src="' + res.sort[i].MainImage + '" alt="" />' +
                    '<div class="banner-info">' +
                    '<div class="product-value">' +                    
                    '<del>' + res.sort[i].MainPrice + '</del > ' +
                    '<span>' + res.sort[i].LowerPrice + '</span > ' +
                    '</div>' +
                    '<p> ' + res.sort[i].Category + '<br />تخفیف تا <br/> <strong>' + percent + '%</strong> </p>' +
                    '</div>' +
                    '</div>'
                )
            }
            if (res.sort.length > 0) {
                var percent = Math.round(((res.sort[0].MainPrice - res.sort[0].LowerPrice) / res.sort[0].MainPrice) * 100);
                $("#highestdiscount").html(percent)
            }
        }
        else {
            Swal.fire({
                title: '<strong>عملیات ناموفق</strong>',
                icon: 'error',
                html:
                    res.prod
            });
        }
    })

    .fail(function () {

    })

    .always(function () {

    });


$.post("/Home/soonevents")

    .done(function (res) {
        if (res.stat == true) {
            for (var i = 0; i < Math.min(2, res.prod.length); i++) {

                $("#comingsoonevents").append(
                    '<div class="col-lg-6">' +
                    '<div class="banner-md hover-effect">' +
                    '<img src="' + res.prod[i].ComingImage + '" alt="" />' +
                    '<div class="example clock-wrapper">' +
                    '<div id="soonevent_' + res.prod[i].SCode + '" class="clock"></div>' +
                    '</div>' +
                    '</div>' +
                    '</div>'
                )
                var match = /\/Date\((\d+)\)\//.exec(res.prod[i].ComingDateTime),
                    num = match && parseInt(match[1], 10);
                var flipid = $(this).attr("id");

                var now = new Date().getTime();

                var distance = Math.floor((num - now) / 1000);

                var clock;
                // Instantiate a counter
                clock = new FlipClock($("#soonevent_" + res.prod[i].SCode), distance, {
                    clockFace: 'DailyCounter',
                    autoStart: true,
                    countdown: true,
                    callbacks: {

                        stop: function () {
                            window.location.reload();
                        }
                    }
                });
            }
        }
        else {
            Swal.fire({
                title: '<strong>عملیات ناموفق</strong>',
                icon: 'error',
                html:
                    res.prod
            });
        }
    })

    .fail(function () {

    })

    .always(function () {

    });



function scrollprod(classname) {

    var idd = classname.split('_');

    $.post("/Home/getsubcats", { idd: idd[1] })

        .done(function (res) {
            $("#subcat").empty();

            for (var item in res) {

                $("#subcat").append(

                    '<div class="col-lg-3">' +
                    ' <div id="subprod_' + res[item].pkID + '" class="single-product-cat">' +
                    '<a oncontextmenu="rc(this.className)" onclick="callprods(this.className);return false;" class="subprods_' + res[item].subCategories + '_' + res[item].hashed + '_' + res[item].UCode + '" href="http://emrooz.xyz/Home/Products/?param1=' + res[item].subCategories + '&param2=' + res[item].UCode + '&param3=' + res[item].hashed + '" > <img src="' + res[item].imgpath + '" width=200px height = 110px alt = "" /></a > ' +
                    ' <h4><a oncontextmenu="rc(this.className)" onclick="callprods(this.className);return false;" class="subh4_' + res[item].subCategories + '_' + res[item].hashed + '_' + res[item].UCode + '" href="http://emrooz.xyz/Home/Products/?param1=' + res[item].subCategories + '&param2=' + res[item].UCode + '&param3=' + res[item].hashed + '">' + res[item].subCategories + '</a></h4>' +
                    '</div>' +
                    '</div>'

                )
            }
            $("#subprods").css("display", "block");

        })

        .fail(function () {

        })

        .always(function () {

        });

}

function callprods(cn) {
    var idd = cn.split('_');
    var link = idd[1] + "/" + idd[2];
   
    window.open("http://emrooz.xyz/Home/Products/?param1=" + idd[1] + "&param2=" + idd[3] + "&param3=" + idd[2], "_blank");
}
function rc(cn) {
    var idd = cn.split('_');
    //var link = window.location.href;
    //link = link.replace("http://emrooz.xyz/Home/Products?" + idd[1]);
    //window.open(link);
    return false;
}



$(document).ready(function () {
    $.post("/Home/mostview")

        .done(function (res) {
            var maxHeight = 0;
            if (res.stat == true) {
                for (var item in res.most) {
                    var spaces = res.most[item].Name.replace(/ /g, "-");
                    $("#sixmostview").append(
                        '<div id="height_' + res.most[item].pkID + '" class="neat col - lg - 4">' +

                        '<div class="sameheight product-single">' +
                        '<div class="product-title">' +
                        '<small><span>' + res.most[item].Brand + '</span ></small > ' +
                        '<small><a> ' + res.most[item].UniqCode + '</a ></small > ' +
                        '<h4 style="height:120px"><a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.most[item].UniqCode + '&third=' + res.most[item].ProdHashedID + '" target="_blank"> ' + res.most[item].Name + '</a ></h4 > ' +
                        '</div>' +
                        '<div style="height:200px;margin-bottom: 20px;" class="product-thumb">' +
                        '<a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.most[item].UniqCode + '&third=' + res.most[item].ProdHashedID + '" target="_blank"><img id="imgpro_' + res.most[item].pkID + '" src="' + res.most[item].MainImage + '" alt="" /></a>' +

                        '</div>' +
                        '<div class="product-price-rating">' +
                        '<span>' + res.most[item].Price + '</span>' +

                        '</div>' +

                        '</div>' +
                        '</div>'
                    )
                    if ($("#height_" + res.most[item].pkID).height() > maxHeight) {
                        maxHeight = $("#height_" + res.most[item].pkID).height();
                    }

                }
            }
            else if (res.stat == false) {
                Swal.fire({
                    title: '<strong>عملیات ناموفق</strong>',
                    icon: 'error',
                    html:
                        res.most
                });
            }
            $(".sameheight").height("451px");

            $("#sixmostview").slick({
                dots: true,
                list: false,
                autoplay: true,
                autoplaySpeed: 5000,
                infinite: true,
                speed: 700,
                slidesToShow: 3,
                slidesToScroll: 1,
                adaptiveHeight: true,
                arrows: false,
                prevArrow: '<i class="fa fa-angle-left"></i>',
                nextArrow: '<i class="fa fa-angle-right"></i>',
                responsive: [
                    {
                        breakpoint: 1400,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 993,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 769,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 361,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                        }
                    }
                ]
            });

        })

        .fail(function () {

        })

        .always(function () {

        });

    $.post("/Home/newarrivals")

        .done(function (res) {
            var maxHeight = 0;
            if (res.stat == true) {
                for (var item in res.most) {
                    var spaces = res.most[item].Name.replace(/ /g, "-");
                    $("#sixnewarrivals").append(
                        '<div id="heights_' + res.most[item].pkID + '" class="neat col - lg - 4">' +

                        '<div class="sameheight product-single">' +
                        '<div class="product-title">' +
                        '<small><span>' + res.most[item].Brand + '</span ></small > ' +
                        '<small><a> ' + res.most[item].UniqCode + '</a ></small > ' +
                        '<h4 style="height:120px"><a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.most[item].UniqCode + '&third=' + res.most[item].ProdHashedID + '" target="_blank"> ' + res.most[item].Name + '</a ></h4 > ' +
                        '</div>' +
                        '<div style="height:200px;margin-bottom: 20px;" class="product-thumb">' +
                        '<a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.most[item].UniqCode + '&third=' + res.most[item].ProdHashedID + '" target="_blank"><img id="imgpro_' + res.most[item].pkID + '" src="' + res.most[item].MainImage + '" alt="" /></a>' +

                        '</div>' +
                        '<div class="product-price-rating">' +
                        '<span>' + res.most[item].Price + '</span>' +

                        '</div>' +

                        '</div>' +
                        '</div>'
                    )
                    if ($("#heights_" + res.most[item].pkID).height() > maxHeight) {
                        maxHeight = $("#heights_" + res.most[item].pkID).height();
                    }

                }
            }
            else if (res.stat == false) {
                Swal.fire({
                    title: '<strong>عملیات ناموفق</strong>',
                    icon: 'error',
                    html:
                        res.most
                });
            }
            $(".sameheight").height("451px");

            $("#sixnewarrivals").slick({
                dots: true,
                list: false,
                autoplay: true,
                autoplaySpeed: 5000,
                infinite: true,
                speed: 700,
                slidesToShow: 3,
                slidesToScroll: 1,
                adaptiveHeight: true,
                arrows: false,
                prevArrow: '<i class="fa fa-angle-left"></i>',
                nextArrow: '<i class="fa fa-angle-right"></i>',
                responsive: [
                    {
                        breakpoint: 1400,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 993,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 769,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 361,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                        }
                    }
                ]
            });

        })

        .fail(function () {

        })

        .always(function () {

        });

    $.post("/Home/leastremained")

        .done(function (res) {
            var maxHeight = 0;
            if (res.stat == true) {
                for (var item in res.most) {
                    var spaces = res.most[item].Name.replace(/ /g, "-");
                    $("#sixleastremained").append(
                        '<div id="lheights_' + res.most[item].pkID + '" class="neat col - lg - 4">' +

                        '<div class="sameheight product-single">' +
                        '<div class="product-title">' +
                        '<small><span>' + res.most[item].Brand + '</span ></small > ' +
                        '<small><a> ' + res.most[item].UniqCode + '</a ></small > ' +
                        '<h4 style="height:120px"><a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.most[item].UniqCode + '&third=' + res.most[item].ProdHashedID + '" target="_blank"> ' + res.most[item].Name + '</a ></h4 > ' +
                        '</div>' +
                        '<div style="height:200px;margin-bottom: 20px;" class="product-thumb">' +
                        '<a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.most[item].UniqCode + '&third=' + res.most[item].ProdHashedID + '" target="_blank"><img id="imgpro_' + res.most[item].pkID + '" src="' + res.most[item].MainImage + '" alt="" /></a>' +

                        '</div>' +
                        '<div class="product-price-rating">' +
                        '<span>' + res.most[item].Price + '</span>' +

                        '</div>' +

                        '</div>' +
                        '</div>'
                    )
                    if ($("#lheights_" + res.most[item].pkID).height() > maxHeight) {
                        maxHeight = $("#lheights_" + res.most[item].pkID).height();
                    }

                }
            }
            else if (res.stat == false) {
                Swal.fire({
                    title: '<strong>عملیات ناموفق</strong>',
                    icon: 'error',
                    html:
                        res.most
                });
            }
            $(".sameheight").height("451px");

            $("#sixleastremained").slick({
                dots: true,
                list: false,
                autoplay: true,
                autoplaySpeed: 5000,
                infinite: true,
                speed: 700,
                slidesToShow: 3,
                slidesToScroll: 1,
                adaptiveHeight: true,
                arrows: false,
                prevArrow: '<i class="fa fa-angle-left"></i>',
                nextArrow: '<i class="fa fa-angle-right"></i>',
                responsive: [
                    {
                        breakpoint: 1400,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 993,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 769,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 361,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                        }
                    }
                ]
            });

        })

        .fail(function () {

        })

        .always(function () {

        });

    $.post("/Home/allbestseller")

        .done(function (res) {
            var maxHeight = 0;
            if (res.stat == true) {
                for (var item in res.all) {
                    var spaces = res.all[item].Name.replace(/ /g, "-");
                    $("#all-best").append(
                        '<div class="neat col-lg-3">' +

                        '<div class="sameheight product-single">' +
                        '<div class="product-title">' +
                        '<small><span>' + res.all[item].Brand + '</span ></small > ' +
                        '<small><a> ' + res.all[item].UniqCode + '</a ></small > ' +
                        '<h4 style="height:120px"><a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.all[item].UniqCode + '&third=' + res.all[item].ProdHashedID + '" target="_blank"> ' + res.all[item].Name + '</a ></h4 > ' +
                        '</div>' +
                        '<div style="height:200px;margin-bottom: 20px;" class="product-thumb">' +
                        '<a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.all[item].UniqCode + '&third=' + res.all[item].ProdHashedID + '" target="_blank"><img id="imgprod_' + res.all[item].ProductpkID + '" src="' + res.all[item].MainImage + '" alt="" /></a>' +

                        '</div>' +
                        '<div class="product-price-rating">' +
                        '<span>' + res.all[item].Price + '</span>' +

                        '</div>' +

                        '</div>' +
                        '</div>'
                    )

                }
                for (var item in res.first) {
                    var spaces = res.first[item].Name.replace(/ /g, "-");
                    $("#first-category").append(
                        '<div class="neat col-lg-3">' +

                        '<div class="sameheight product-single">' +
                        '<div class="product-title">' +
                        '<small><span>' + res.first[item].Brand + '</span ></small > ' +
                        '<small><a> ' + res.first[item].UniqCode + '</a ></small > ' +
                        '<h4 style="height:120px"><a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.first[item].UniqCode + '&third=' + res.first[item].ProdHashedID + '" target="_blank"> ' + res.first[item].Name + '</a ></h4 > ' +
                        '</div>' +
                        '<div style="height:200px;margin-bottom: 20px;" class="product-thumb">' +
                        '<a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.first[item].UniqCode + '&third=' + res.first[item].ProdHashedID + '" target="_blank"><img id="imgprodu_' + res.first[item].ProductpkID + '" src="' + res.first[item].MainImage + '" alt="" /></a>' +

                        '</div>' +
                        '<div class="product-price-rating">' +
                        '<span>' + res.first[item].Price + '</span>' +

                        '</div>' +

                        '</div>' +
                        '</div>'
                    )

                }

                for (var item in res.second) {
                    var spaces = res.second[item].Name.replace(/ /g, "-");
                    $("#second-category").append(
                        '<div class="neat col-lg-3">' +

                        '<div class="sameheight product-single">' +
                        '<div class="product-title">' +
                        '<small><span>' + res.second[item].Brand + '</span ></small > ' +
                        '<small><a> ' + res.second[item].UniqCode + '</a ></small > ' +
                        '<h4 style="height:120px"><a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.second[item].UniqCode + '&third=' + res.second[item].ProdHashedID + '" target="_blank"> ' + res.second[item].Name + '</a ></h4 > ' +
                        '</div>' +
                        '<div style="height:200px;margin-bottom: 20px;" class="product-thumb">' +
                        '<a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.second[item].UniqCode + '&third=' + res.second[item].ProdHashedID + '" target="_blank"><img id="imgproduc_' + res.second[item].ProductpkID + '" src="' + res.second[item].MainImage + '" alt="" /></a>' +

                        '</div>' +
                        '<div class="product-price-rating">' +
                        '<span>' + res.second[item].Price + '</span>' +

                        '</div>' +

                        '</div>' +
                        '</div>'
                    )

                }
                for (var item in res.third) {
                    var spaces = res.third[item].Name.replace(/ /g, "-");
                    $("#third-category").append(
                        '<div class="neat col-lg-3">' +

                        '<div class="sameheight product-single">' +
                        '<div class="product-title">' +
                        '<small><span>' + res.third[item].Brand + '</span ></small > ' +
                        '<small><a> ' + res.third[item].UniqCode + '</a ></small > ' +
                        '<h4 style="height:120px"><a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.third[item].UniqCode + '&third=' + res.third[item].ProdHashedID + '" target="_blank"> ' + res.third[item].Name + '</a ></h4 > ' +
                        '</div>' +
                        '<div style="height:200px;margin-bottom: 20px;" class="product-thumb">' +
                        '<a href="http://emrooz.xyz/Home/PDetails/?first=' + spaces + '&second=' + res.third[item].UniqCode + '&third=' + res.third[item].ProdHashedID + '" target="_blank"><img id="imgproduct_' + res.third[item].ProductpkID + '" src="' + res.third[item].MainImage + '" alt="" /></a>' +

                        '</div>' +
                        '<div class="product-price-rating">' +
                        '<span>' + res.third[item].Price + '</span>' +

                        '</div>' +

                        '</div>' +
                        '</div>'
                    )

                }
                if (res.all.length > 3) {
                    document.getElementById("all-best").classList.add("bestsellers");
                }
                if (res.first.length > 3) {
                    document.getElementById("first-category").classList.add("bestsellers");
                }
                if (res.second.length > 3) {
                    document.getElementById("second-category").classList.add("bestsellers");
                }
                if (res.third.length > 3) {
                    document.getElementById("third-category").classList.add("bestsellers");
                }

                $(".bestsellers").slick({
                    dots: true,
                    list: false,
                    autoplay: true,
                    autoplaySpeed: 5000,
                    infinite: true,
                    speed: 700,
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    adaptiveHeight: true,
                    arrows: false,
                    prevArrow: '<i class="fa fa-angle-left"></i>',
                    nextArrow: '<i class="fa fa-angle-right"></i>',
                    responsive: [
                        {
                            breakpoint: 1400,
                            settings: {
                                slidesToShow: 4,
                                slidesToScroll: 1,
                            }
                        },
                        {
                            breakpoint: 993,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 3,
                            }
                        },
                        {
                            breakpoint: 769,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 2,
                            }
                        },
                        {
                            breakpoint: 361,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1,
                            }
                        }
                    ]
                })

                $("#Best-Sellers").on("click", function (e) {
                    // 1 
                    e.preventDefault();

                    // 2 
                    const href = $(this).attr("href");
                    // 3 
                    $("html, body").animate({ scrollTop: $(href).offset().top }, 2000);
                });
            }
            else if (res.stat == false) {
                Swal.fire({
                    title: '<strong>عملیات ناموفق</strong>',
                    icon: 'error',
                    html:
                        res.most
                });
            }
            $(".sameheight").height("451px");

        })

        .fail(function () {

        })

        .always(function () {

        });

    $.post("/Home/deal")

        .done(function (res) {
            for (var item in res) {

                var spaces = res[item].OffName.replace(/ /g, "-");
                var percent = Math.round(((res[item].OffMainPrice - res[item].OffLowerPrice) / res[item].OffMainPrice) * 100);
                var progress = Math.round((res[item].OffSold / (res[item].OffSold + res[item].OffQuantity)) * 100);
                $("#dealoff").append(
                    //'<div>' +
                    //'<img src="/assets/img/3.jpg"/>' +
                    //'</div>'
                    '<div class="col-lg-12 ' + res[item].OffProdBrand + ' ' + res[item].OffProdColor + '">' +
                    '<div class="flexible product-single">' +
                    '<div class="product-title">' +
                    '<small><span> ' + res[item].OffProdBrand + '</span ></small > ' +
                    '<small><a> ' + res[item].OffProdCode + '</a ></small > ' +
                    '<h4 style="height:120px"><a>' + res[item].OffName + '</a ></h4 > ' +
                    '</div>' +
                    '<div class="product-thumb">' +
                    '<a><img src="' + res[item].OffProdImage + '" alt="" /></a>' +
                    '<div class="downsale"><span>-</span>' + percent + '%</div>' +
                    '<div class="product-quick-view">' +
                    '<a href="http://emrooz.xyz/Home/Products/?char1=' + spaces + '&id=' + res[item].OffProdCode + '&know=' + res[item].OffProdHashed + '" target="_blank">مشاهده محصولات مشابه</a>' +
                    '</div>' +
                    '</div>' +
                    '<div class="product-price-rating">' +

                    '<span class="spanoffprice">' + res[item].OffLowerPrice + '</span>' +
                    '<del>' + res[item].OffMainPrice + '</del > ' +
                    '</div>' +
                    //'<div class="pull-right">' +
                    //'<i class="fa fa-star-o"></i>' +
                    //'<i class="fa fa-star-o"></i>' +
                    //'<i class="fa fa-star-o"></i>' +
                    //'<i class="fa fa-star-o"></i>' +
                    //'<i class="fa fa-star-o"></i>' +
                    //'<span class="rating-quantity">(0)</span>' +
                    //'</div>' +
                    '<div class="product-availability">' +
                    '<div class="progress">' +
                    '<div class="progress-bar" role="progressbar" aria-valuenow="' + progress + '" aria-valuemin="0" aria-valuemax="100" style="width:' + progress + '%;">' +
                    '</div>' +
                    '</div>' +
                    '<span>Already Sold: <span>' + res[item].OffSold + '</span></span>' +
                    '<span>Available: <span>' + res[item].OffQuantity + '</span></span>' +
                    '</div>' +
                    '<div class="example clock-wrapper">' +
                    '<div id="dealoff_' + res[item].OffProdCode + '" class="clock"></div>' +
                    '</div>' +

                    '</div>' +
                    '</div>'
                )
                if (res[item].OffEndTime != null) {
                    var match = /\/Date\((\d+)\)\//.exec(res[item].OffEndTime),
                        num = match && parseInt(match[1], 10);
                    var flipid = $(this).attr("id");

                    var now = new Date().getTime();

                    var distance = Math.floor((num - now) / 1000);

                    var clock;
                    // Instantiate a counter
                    clock = new FlipClock($("#dealoff_" + res[item].OffProdCode), distance, {
                        clockFace: 'DailyCounter',
                        autoStart: true,
                        countdown: true,
                        callbacks: {

                            stop: function () {
                                window.location.reload();
                            }
                        }
                    });
                }
            }

            $("#dealoff").slick({
                dots: false,
                list: false,
                autoplay: true,
                autoplaySpeed: 5000,
                infinite: true,
                speed: 700,
                slidesToShow: 1,
                slidesToScroll: 1,
                adaptiveHeight: true,
                arrows: false,
                responsive: [
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 481,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                        }
                    }
                ]
            });

        })

        .fail(function () {

        })

        .always(function () {

        });


    $.post("/Home/leasttime")

        .done(function (res) {
            if (res.stat == true) {
                if (res.prod.length > 0) {
                    var feedback = res.prod.sort(function (a, b) {
                        return a.Date.localeCompare(b.Date) || b.Code - a.Code;
                    });

                    for (var item in feedback) {

                        var spaces = feedback[item].Name.replace(/ /g, "-");
                        var percent = Math.round(((feedback[item].MainPrice - feedback[item].LowerPrice) / feedback[item].MainPrice) * 100);
                        var progress = Math.round((feedback[item].Sold / (feedback[item].Sold + feedback[item].Quantity)) * 100);

                        $("#recentprods").append(
                            //'<div>' +
                            //'<img src="/assets/img/3.jpg"/>' +
                            //'</div>'
                            '<div class="col-lg-3 ' + feedback[item].Brand + ' ' + feedback[item].Color + '">' +
                            '<div class="flexible product-single">' +
                            '<div class="product-title">' +
                            '<small><span> ' + feedback[item].Brand + '</span ></small > ' +
                            '<small><a> ' + feedback[item].Code + '</a ></small > ' +
                            '<h4 style="height:120px"><a href="http://emrooz.xyz/Home/PDetails/?name=' + spaces + '&id=' + feedback[item].Code + '&know=' + feedback[item].Hashed + '" target="_blank">' + feedback[item].Name + '</a ></h4 > ' +
                            '</div>' +
                            '<div class="product-thumb">' +
                            '<a href="http://emrooz.xyz/Home/PDetails/?name=' + spaces + '&id=' + feedback[item].Code + '&know=' + feedback[item].Hashed + '" target="_blank"><img src="' + feedback[item].Image + '" alt="" /></a>' +
                            '<div class="downsale"><span>-</span>' + percent + '%</div>' +
                            //'<div class="product-quick-view">' +
                            //'<a href="http://emrooz.xyz/Home/PDetails/?name=' + spaces + '&id=' + res[item].OffProdCode + '&know=' + res[item].OffProdHashed + '" target="_blank">مشاهده محصولات مشابه</a>' +
                            //'</div>' +
                            '</div>' +
                            '<div class="product-price-rating">' +

                            '<span class="spanoffprice">' + feedback[item].LowerPrice + '</span>' +
                            '<del>' + feedback[item].MainPrice + '</del > ' +
                            '</div>' +
                            //'<div class="pull-right">' +
                            //'<i class="fa fa-star-o"></i>' +
                            //'<i class="fa fa-star-o"></i>' +
                            //'<i class="fa fa-star-o"></i>' +
                            //'<i class="fa fa-star-o"></i>' +
                            //'<i class="fa fa-star-o"></i>' +
                            //'<span class="rating-quantity">(0)</span>' +
                            //'</div>' +
                            '<div class="product-availability">' +
                            '<div class="progress">' +
                            '<div class="progress-bar" role="progressbar" aria-valuenow="' + progress + '" aria-valuemin="0" aria-valuemax="100" style="width:' + progress + '%;">' +
                            '</div>' +
                            '</div>' +
                            '<span>Already Sold: <span>' + feedback[item].Sold + '</span></span>' +
                            '<span>Available: <span>' + feedback[item].Quantity + '</span></span>' +
                            '</div>' +
                            '<div class="example clock-wrapper">' +
                            '<div id="leasttime_' + feedback[item].Code + '" class="clock"></div>' +
                            '</div>' +

                            '</div>' +
                            '</div>'
                        )
                        var match = /\/Date\((\d+)\)\//.exec(feedback[item].Date),
                            num = match && parseInt(match[1], 10);
                        var flipid = $(this).attr("id");

                        var now = new Date().getTime();

                        var distance = Math.floor((num - now) / 1000);

                        var clock;
                        // Instantiate a counter
                        clock = new FlipClock($("#leasttime_" + feedback[item].Code), distance, {
                            clockFace: 'DailyCounter',
                            autoStart: true,
                            countdown: true,
                            callbacks: {

                                stop: function () {
                                    window.location.reload();
                                }
                            }
                        });


                    }
                    if (res.prod.length > 3) {
                        $("#recentprods").addClass("recentproducts");
                    }
                    $(".recentproducts").slick({
                        dots: false,
                        list: false,
                        autoplay: true,
                        autoplaySpeed: 5000,
                        infinite: true,
                        speed: 700,
                        slidesToShow: 4,
                        slidesToScroll: 1,
                        adaptiveHeight: true,
                        arrows: true,
                        prevArrow: '<span class="priv-arrow"><i class="fa fa-angle-left"></i>',
                        nextArrow: '<span class="next-arrow"><i class="fa fa-angle-right"></i>',
                        responsive: [
                            {
                                breakpoint: 769,
                                settings: {
                                    slidesToShow: 1,
                                    slidesToScroll: 1,
                                }
                            },
                            {
                                breakpoint: 361,
                                settings: {
                                    slidesToShow: 1,
                                    slidesToScroll: 1,
                                }
                            }
                        ]
                    });
                }
                else {
                    $("#recentprods").append(
                        '<div>' +
                        
                        '<div class="col-lg-12">' +
                        '<div style="margin-bottom:40px;margin-top:40px;">' +
                        '<h4 style="margin-left:60%;color:red">امروز محصول تخفیف داری موجود نیست.روزهای آینده مجددا پیگیری فرمایید</h4>' +
                        '</div>' +
                        
                        '</div>' +
                        '</div>'
                    )
                }
                $("#TodaysDeal").on("click", function (e) {
                    // 1 
                    e.preventDefault();

                    // 2 
                    const href = $(this).attr("href");
                    // 3 
                    $("html, body").animate({ scrollTop: $(href).offset().top }, 2000);
                });
            }
            else {
                Swal.fire({
                    title: '<strong>عملیات ناموفق</strong>',
                    icon: 'error',
                    html:
                        res.prod
                });
            }
        })

        .fail(function () {

        })

        .always(function () {

        });

    $(".contactus").on("click", function (e) {
        e.preventDefault();

        // 2 
        const href = $(this).attr("href");
        // 3 
        $("html, body").animate({ scrollTop: $(href).offset().top }, 2000);
    })
    var req = $.parseJSON($.ajax({

        type: "POST",
        url: "/Home/allproducts",
        async: false

    }).responseText);

    $("#myInput").prop('disabled', true);

    $("#catsearch").on("change", function () {
        var selected = $("#catsearch").val();
        document.getElementById("myInput").value = "";
        switch (selected) {
            case "تمامی محصولات":
                $("#myInput").prop('disabled', false);
                var allproducts = req.all;
                break;
            case "محصولات تخفیف دار":
                $("#myInput").prop('disabled', false);
                var allproducts = req.disc;
                break;
            case "رویدادها و طرح ها":
                $("#myInput").prop('disabled', false);
                var allproducts = req.events;
                break;
            case "انتخاب دسته":
                $("#myInput").prop('disabled', true);
                break;
        }


        function autocomplete(inp, arr) {
            /*the autocomplete function takes two arguments,
            the text field element and an array of possible autocompleted values:*/
            var currentFocus;
            /*execute a function when someone writes in the text field:*/
            inp.addEventListener("input", function (e) {
                var a, b, i, val = this.value;
                /*close any already open lists of autocompleted values*/
                closeAllLists();
                if (!val) { return false; }
                currentFocus = -1;
                /*create a DIV element that will contain the items (values):*/
                a = document.createElement("DIV");
                a.setAttribute("id", this.id + "autocomplete-list");
                a.setAttribute("class", "autocomplete-items");
                /*append the DIV element as a child of the autocomplete container:*/
                this.parentNode.appendChild(a);
                /*for each item in the array...*/
                for (i = 0; i < arr.length; i++) {
                    /*check if the item starts with the same letters as the text field value:*/
                    if (arr[i].toUpperCase().includes(val.toUpperCase())) {
                        /*create a DIV element for each matching element:*/
                        b = document.createElement("DIV");
                        var text = "";

                        var regEscape = v => v.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
                        var regex = new RegExp(regEscape(val), "gi");
                        var result = arr[i].split(regex);
                        var matchh = arr[i].match(regex);

                        for (var j = 0; j < matchh.length; j++) {
                            text += result[j] + "<strong>" + matchh[j] + "</strong>"
                        }
                        text += result[result.length - 1];
                        /*make the matching letters bold:*/
                        b.innerHTML = text;

                        /*insert a input field that will hold the current array item's value:*/
                        b.innerHTML += "<input type='hidden' value='" + arr[i] + "'>";
                        /*execute a function when someone clicks on the item value (DIV element):*/
                        b.addEventListener("click", function (e) {
                            /*insert the value for the autocomplete text field:*/
                            inp.value = this.getElementsByTagName("input")[0].value;
                            /*close the list of autocompleted values,
                            (or any other open lists of autocompleted values:*/
                            closeAllLists();
                        });
                        a.appendChild(b);
                    }
                }
            });
            /*execute a function presses a key on the keyboard:*/
            inp.addEventListener("keydown", function (e) {
                var x = document.getElementById(this.id + "autocomplete-list");
                if (x) x = x.getElementsByTagName("div");
                if (e.keyCode == 40) {
                    /*If the arrow DOWN key is pressed,
                    increase the currentFocus variable:*/
                    currentFocus++;
                    /*and and make the current item more visible:*/
                    addActive(x);
                } else if (e.keyCode == 38) { //up
                    /*If the arrow UP key is pressed,
                    decrease the currentFocus variable:*/
                    currentFocus--;
                    /*and and make the current item more visible:*/
                    addActive(x);
                } else if (e.keyCode == 13) {
                    /*If the ENTER key is pressed, prevent the form from being submitted,*/
                    e.preventDefault();
                    if (currentFocus > -1) {
                        /*and simulate a click on the "active" item:*/
                        if (x) x[currentFocus].click();
                    }
                }
            });
            function addActive(x) {
                /*a function to classify an item as "active":*/
                if (!x) return false;
                /*start by removing the "active" class on all items:*/
                removeActive(x);
                if (currentFocus >= x.length) currentFocus = 0;
                if (currentFocus < 0) currentFocus = (x.length - 1);
                /*add class "autocomplete-active":*/
                x[currentFocus].classList.add("autocomplete-active");
            }
            function removeActive(x) {
                /*a function to remove the "active" class from all autocomplete items:*/
                for (var i = 0; i < x.length; i++) {
                    x[i].classList.remove("autocomplete-active");
                }
            }
            function closeAllLists(elmnt) {
                /*close all autocomplete lists in the document,
                except the one passed as an argument:*/
                var x = document.getElementsByClassName("autocomplete-items");
                for (var i = 0; i < x.length; i++) {
                    if (elmnt != x[i] && elmnt != inp) {
                        x[i].parentNode.removeChild(x[i]);
                    }
                }
            }
            /*execute a function when someone clicks in the document:*/
            document.addEventListener("click", function (e) {
                closeAllLists(e.target);
            });
        }
        autocomplete(document.getElementById("myInput"), allproducts);
    })
})

$("#btnsearch").on("click", function (e) {
    e.preventDefault();

    var choose = document.getElementById("myInput").value;
    
    $.post("/Home/searchresult", { ls: choose })

        .done(function (res) {
            var spaces = res[1].replace(/ /g, "-");
            window.open("http://emrooz.xyz/Home/PDetails/?first=" + spaces + "&second=" + res[2] + "&third=" + res[3], target = "_blank");

        })

        .fail(function () {

        })

        .always(function () {

        });
})

$(document).ready(function () {
    var req = $.parseJSON($.ajax({

        type: "POST",
        url: "/Home/allproducts",
        async: false

    }).responseText);
    $("#myInputmob").prop('disabled', true);

    $("#catsearchmob").on("change", function () {
        var selected = $("#catsearchmob").val();
        document.getElementById("myInputmob").value = "";
        switch (selected) {
            case "تمامی محصولات":
                $("#myInputmob").prop('disabled', false);
                var allproducts = req.all;
                break;
            case "محصولات تخفیف دار":
                $("#myInputmob").prop('disabled', false);
                var allproducts = req.disc;
                break;
            case "رویدادها و طرح ها":
                $("#myInputmob").prop('disabled', false);
                var allproducts = req.events;
                break;
            case "انتخاب دسته":
                $("#myInputmob").prop('disabled', true);
                break;
        }


        function autocomplete(inp, arr) {
            /*the autocomplete function takes two arguments,
            the text field element and an array of possible autocompleted values:*/
            var currentFocus;
            /*execute a function when someone writes in the text field:*/
            inp.addEventListener("input", function (e) {
                var a, b, i, val = this.value;
                /*close any already open lists of autocompleted values*/
                closeAllLists();
                if (!val) { return false; }
                currentFocus = -1;
                /*create a DIV element that will contain the items (values):*/
                a = document.createElement("DIV");
                a.setAttribute("id", this.id + "autocomplete-list");
                a.setAttribute("class", "autocomplete-items");
                /*append the DIV element as a child of the autocomplete container:*/
                this.parentNode.appendChild(a);
                /*for each item in the array...*/
                for (i = 0; i < arr.length; i++) {
                    /*check if the item starts with the same letters as the text field value:*/
                    if (arr[i].toUpperCase().includes(val.toUpperCase())) {
                        /*create a DIV element for each matching element:*/
                        b = document.createElement("DIV");
                        var text = "";

                        var regEscape = v => v.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
                        var regex = new RegExp(regEscape(val), "gi");
                        var result = arr[i].split(regex);
                        var matchh = arr[i].match(regex);

                        for (var j = 0; j < matchh.length; j++) {
                            text += result[j] + "<strong>" + matchh[j] + "</strong>"
                        }
                        text += result[result.length - 1];
                        /*make the matching letters bold:*/
                        b.innerHTML = text;

                        /*insert a input field that will hold the current array item's value:*/
                        b.innerHTML += "<input type='hidden' value='" + arr[i] + "'>";
                        /*execute a function when someone clicks on the item value (DIV element):*/
                        b.addEventListener("click", function (e) {
                            /*insert the value for the autocomplete text field:*/
                            inp.value = this.getElementsByTagName("input")[0].value;
                            /*close the list of autocompleted values,
                            (or any other open lists of autocompleted values:*/
                            closeAllLists();
                        });
                        a.appendChild(b);
                    }
                }
            });
            /*execute a function presses a key on the keyboard:*/
            inp.addEventListener("keydown", function (e) {
                var x = document.getElementById(this.id + "autocomplete-list");
                if (x) x = x.getElementsByTagName("div");
                if (e.keyCode == 40) {
                    /*If the arrow DOWN key is pressed,
                    increase the currentFocus variable:*/
                    currentFocus++;
                    /*and and make the current item more visible:*/
                    addActive(x);
                } else if (e.keyCode == 38) { //up
                    /*If the arrow UP key is pressed,
                    decrease the currentFocus variable:*/
                    currentFocus--;
                    /*and and make the current item more visible:*/
                    addActive(x);
                } else if (e.keyCode == 13) {
                    /*If the ENTER key is pressed, prevent the form from being submitted,*/
                    e.preventDefault();
                    if (currentFocus > -1) {
                        /*and simulate a click on the "active" item:*/
                        if (x) x[currentFocus].click();
                    }
                }
            });
            function addActive(x) {
                /*a function to classify an item as "active":*/
                if (!x) return false;
                /*start by removing the "active" class on all items:*/
                removeActive(x);
                if (currentFocus >= x.length) currentFocus = 0;
                if (currentFocus < 0) currentFocus = (x.length - 1);
                /*add class "autocomplete-active":*/
                x[currentFocus].classList.add("autocomplete-active");
            }
            function removeActive(x) {
                /*a function to remove the "active" class from all autocomplete items:*/
                for (var i = 0; i < x.length; i++) {
                    x[i].classList.remove("autocomplete-active");
                }
            }
            function closeAllLists(elmnt) {
                /*close all autocomplete lists in the document,
                except the one passed as an argument:*/
                var x = document.getElementsByClassName("autocomplete-items");
                for (var i = 0; i < x.length; i++) {
                    if (elmnt != x[i] && elmnt != inp) {
                        x[i].parentNode.removeChild(x[i]);
                    }
                }
            }
            /*execute a function when someone clicks in the document:*/
            document.addEventListener("click", function (e) {
                closeAllLists(e.target);
            });
        }
        autocomplete(document.getElementById("myInputmob"), allproducts);
    })
})

$("#btnsearchmob").on("click", function (e) {
    e.preventDefault();

    var choose = document.getElementById("myInputmob").value;
    
    $.post("/Home/searchresult", { ls: choose })

        .done(function (res) {
            var spaces = res[1].replace(/ /g, "-");
            window.open("http://emrooz.xyz/Home/PDetails/?first=" + spaces + "&second=" + res[2] + "&third=" + res[3], target = "_blank");

        })

        .fail(function () {

        })

        .always(function () {

        });
})
var urlParams = new URLSearchParams(window.location.search);

var v1 = urlParams.get('myvar1');

if (v1 != null) {
    scrollprod(v1);
    document.getElementById("upcoll").scrollIntoView({ behavior: 'smooth' });
    window.history.pushState({}, document.title, "/" + "Home/Index");
}

function updatebadge() {
    var shop = localStorage.getItem("basket");
    var newitems = [];
    if (shop != null) {
        var tp = 0;
        $("#indexcartproducts").addClass("cart-dropdown");
        $("#listindexcartproducts").addClass("cart-dropdown");
        var items = shop.split(',').map(Number);
        document.getElementById("indexprodcart").innerHTML = items.length;
        document.getElementById("indexprodcart").style.backgroundColor = "#e23e1d";
        document.getElementById("listindexprodcart").innerHTML = items.length;
        document.getElementById("listindexprodcart").style.backgroundColor = "#e23e1d";
        var unique = [...new Set(items)].toString();
        $(document).ready(function () {
            $.ajax({
                type: 'POST',
                url: "/Home/basket",
                data: { unique: unique },
                async: true,
                success: function (res) {
                    if (res.stat == true) {

                        $("#indexcartproducts").empty();
                        $("#listindexcartproducts").empty();
                        var ul = document.createElement("UL");
                        ul.setAttribute("id", "ulcart");
                        document.getElementById("indexcartproducts").appendChild(ul);
                        var listul = document.createElement("UL");
                        listul.setAttribute("id", "listulcart");
                        document.getElementById("listindexcartproducts").appendChild(listul);
                        if (res.prod.length > 0) {
                            for (var item in res.prod) {
                                $("#ulcart").append(
                                    '<li id="licart_' + res.prod[item].UniqCode + '">' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="mini-cart-thumb">' +
                                    '<a><img src="' + res.prod[item].MainImage + '" alt="" /></a>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="col-lg-8">' +
                                    '<div class="mini-cart-heading">' +

                                    '<h5>' + res.prod[item].Name + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="shadowcart">' +
                                    '<div style="text-align:left;"><a id="indexminuscart_' + res.prod[item].UniqCode + '_' + res.prod[item].Quantity + '_' + res.prod[item].Price + '" onclick="deletelist(this.id)"><i class="minus" id="indextrashlist_' + res.prod[item].UniqCode + '_' + res.prod[item].Quantity + '" ></i></a></div>' +
                                    '<div style="text-align:center;"><span id="indexcartprod_' + res.prod[item].UniqCode + '"></span></div>' +
                                    '<div style="text-align:right;"><a id="indexpluscart_' + res.prod[item].UniqCode + '_' + res.prod[item].Quantity + '_' + res.prod[item].Price + '" onclick=pluslist(this.id)><i id="indexpluscart_' + res.prod[item].UniqCode + '_' + res.prod[item].Quantity + '" class="plus fa fa-plus"></i></a></div>' +
                                    '</div>' +
                                    '</div>' +


                                    '<div class="col-lg-8">' +
                                    '<h5 id="indexcartprice_' + res.prod[item].UniqCode + '">' + res.prod[item].Price + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +

                                    '</li>'
                                )
                                $("#listulcart").append(
                                    '<li id="listlicart_' + res.prod[item].UniqCode + '">' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="mini-cart-thumb">' +
                                    '<a><img src="' + res.prod[item].MainImage + '" alt="" /></a>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="col-lg-8">' +
                                    '<div class="mini-cart-heading">' +

                                    '<h5>' + res.prod[item].Name + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="shadowcart">' +
                                    '<div style="text-align:left;"><a id="listindexminuscart_' + res.prod[item].UniqCode + '_' + res.prod[item].Quantity + '_' + res.prod[item].Price + '" onclick="deletelist(this.id)"><i class="minus" id="listindextrashlist_' + res.prod[item].UniqCode + '_' + res.prod[item].Quantity + '" ></i></a></div>' +
                                    '<div style="text-align:center;"><span id="listindexcartprod_' + res.prod[item].UniqCode + '"></span></div>' +
                                    '<div style="text-align:right;"><a id="listindexpluscart_' + res.prod[item].UniqCode + '_' + res.prod[item].Quantity + '_' + res.prod[item].Price + '" onclick=pluslist(this.id)><i id="listindexpluscart_' + res.prod[item].UniqCode + '_' + res.prod[item].Quantity + '" class="plus fa fa-plus"></i></a></div>' +
                                    '</div>' +
                                    '</div>' +


                                    '<div class="col-lg-8">' +
                                    '<h5 id="listindexcartprice_' + res.prod[item].UniqCode + '">' + res.prod[item].Price + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +

                                    '</li>'
                                )
                                var quantity = items.filter(x => x == res.prod[item].UniqCode).length;
                                if (quantity >= res.prod[item].Quantity) {
                                    document.getElementById("indexcartprod_" + res.prod[item].UniqCode).innerHTML = res.prod[item].Quantity;
                                    document.getElementById("indexcartprice_" + res.prod[item].UniqCode).innerHTML = (res.prod[item].Quantity) * (res.prod[item].Price);
                                    document.getElementById("listindexcartprod_" + res.prod[item].UniqCode).innerHTML = res.prod[item].Quantity;
                                    document.getElementById("listindexcartprice_" + res.prod[item].UniqCode).innerHTML = (res.prod[item].Quantity) * (res.prod[item].Price);
                                    tp += (res.prod[item].Quantity) * (res.prod[item].Price);
                                    $("#indextrashlist_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).addClass("fa fa-minus");
                                    $("#indexpluscart_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity + "_" + res.prod[item].Price).css("disabled", true);
                                    $("#indexpluscart_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).removeClass("plus");
                                    $("#indexpluscart_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).addClass("colorplus");
                                    $("#listindextrashlist_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).addClass("fa fa-minus");
                                    $("#listindexpluscart_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity + "_" + res.prod[item].Price).css("disabled", true);
                                    $("#listindexpluscart_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).removeClass("plus");
                                    $("#listindexpluscart_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).addClass("colorplus");
                                    for (var i = 0; i < res.prod[item].Quantity; i++) {
                                        newitems.push(res.prod[item].UniqCode);
                                    }
                                }
                                else if (quantity > 1 && quantity < res.prod[item].Quantity) {
                                    document.getElementById("indexcartprod_" + res.prod[item].UniqCode).innerHTML = quantity;
                                    document.getElementById("indexcartprice_" + res.prod[item].UniqCode).innerHTML = (quantity) * (res.prod[item].Price);
                                    document.getElementById("listindexcartprod_" + res.prod[item].UniqCode).innerHTML = quantity;
                                    document.getElementById("listindexcartprice_" + res.prod[item].UniqCode).innerHTML = (quantity) * (res.prod[item].Price);
                                    tp += (quantity) * (res.prod[item].Price);
                                    $("#indextrashlist_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).addClass("fa fa-minus");
                                    $("#listindextrashlist_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).addClass("fa fa-minus");
                                    for (var i = 0; i < quantity; i++) {
                                        newitems.push(res.prod[item].UniqCode);
                                    }
                                }
                                else if (quantity == 1) {
                                    document.getElementById("indexcartprod_" + res.prod[item].UniqCode).innerHTML = quantity;
                                    document.getElementById("indexcartprice_" + res.prod[item].UniqCode).innerHTML = (quantity) * (res.prod[item].Price);
                                    document.getElementById("listindexcartprod_" + res.prod[item].UniqCode).innerHTML = quantity;
                                    document.getElementById("listindexcartprice_" + res.prod[item].UniqCode).innerHTML = (quantity) * (res.prod[item].Price);
                                    tp += (quantity) * (res.prod[item].Price);
                                    $("#indextrashlist_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).addClass("fa fa-trash-o");
                                    $("#listindextrashlist_" + res.prod[item].UniqCode + "_" + res.prod[item].Quantity).addClass("fa fa-trash-o");
                                    newitems.push(res.prod[item].UniqCode);
                                }
                            }
                        }
                        if (res.offprod.length > 0) {
                            for (var item in res.offprod) {
                                $("#listulcart").append(
                                    '<li id="listlicart_' + res.offprod[item].OffProdCode + '">' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="mini-cart-thumb">' +
                                    '<a><img src="' + res.offprod[item].OffProdImage + '" alt="" /></a>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="col-lg-8">' +
                                    '<div class="mini-cart-heading">' +

                                    '<h5>' + res.offprod[item].OffName + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="shadowcart">' +
                                    '<div style="text-align:left;"><a id="listindexminuscart_' + res.offprod[item].OffProdCode + '_' + res.offprod[item].OffQuantity + '_' + res.offprod[item].OffLowerPrice + '" onclick="deletelist(this.id)"><i id="listindextrashlist_' + res.offprod[item].OffProdCode + '_' + res.offprod[item].OffQuantity + '" class="minus"></i></a></div>' +
                                    '<div style="text-align:center;"><span id="listindexcartprod_' + res.offprod[item].OffProdCode + '"></span></div>' +
                                    '<div style="text-align:right;"><a id="listindexpluscart_' + res.offprod[item].OffProdCode + '_' + res.offprod[item].OffQuantity + '_' + res.offprod[item].OffLowerPrice + '" onclick=pluslist(this.id)><i id="listindexpluscart_' + res.offprod[item].OffProdCode + '_' + res.offprod[item].OffQuantity + '" class="plus fa fa-plus"></i></a></div>' +
                                    '</div>' +
                                    '</div>' +


                                    '<div class="col-lg-8">' +
                                    '<h5 id="listindexcartprice_' + res.offprod[item].OffProdCode + '">' + res.offprod[item].OffLowerPrice + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +

                                    '</li>'
                                )
                                $("#ulcart").append(
                                    '<li id="licart_' + res.offprod[item].OffProdCode + '">' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="mini-cart-thumb">' +
                                    '<a><img src="' + res.offprod[item].OffProdImage + '" alt="" /></a>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="col-lg-8">' +
                                    '<div class="mini-cart-heading">' +

                                    '<h5>' + res.offprod[item].OffName + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="shadowcart">' +
                                    '<div style="text-align:left;"><a id="indexminuscart_' + res.offprod[item].OffProdCode + '_' + res.offprod[item].OffQuantity + '_' + res.offprod[item].OffLowerPrice + '" onclick="deletelist(this.id)"><i id="indextrashlist_' + res.offprod[item].OffProdCode + '_' + res.offprod[item].OffQuantity + '" class="minus"></i></a></div>' +
                                    '<div style="text-align:center;"><span id="indexcartprod_' + res.offprod[item].OffProdCode + '"></span></div>' +
                                    '<div style="text-align:right;"><a id="indexpluscart_' + res.offprod[item].OffProdCode + '_' + res.offprod[item].OffQuantity + '_' + res.offprod[item].OffLowerPrice + '" onclick=pluslist(this.id)><i id="indexpluscart_' + res.offprod[item].OffProdCode + '_' + res.offprod[item].OffQuantity + '" class="plus fa fa-plus"></i></a></div>' +
                                    '</div>' +
                                    '</div>' +


                                    '<div class="col-lg-8">' +
                                    '<h5 id="indexcartprice_' + res.offprod[item].OffProdCode + '">' + res.offprod[item].OffLowerPrice + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +

                                    '</li>'
                                )
                                var quantity = items.filter(x => x == res.offprod[item].OffProdCode).length;
                                if (quantity >= res.offprod[item].OffQuantity) {
                                    document.getElementById("indexcartprod_" + res.offprod[item].OffProdCode).innerHTML = res.offprod[item].OffQuantity;
                                    document.getElementById("indexcartprice_" + res.offprod[item].OffProdCode).innerHTML = (res.offprod[item].OffQuantity) * (res.offprod[item].OffLowerPrice);
                                    document.getElementById("listindexcartprod_" + res.offprod[item].OffProdCode).innerHTML = res.offprod[item].OffQuantity;
                                    document.getElementById("listindexcartprice_" + res.offprod[item].OffProdCode).innerHTML = (res.offprod[item].OffQuantity) * (res.offprod[item].OffLowerPrice);
                                    tp += (res.offprod[item].OffQuantity) * (res.offprod[item].OffLowerPrice);
                                    $("#indextrashlist_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).addClass("fa fa-minus");
                                    $("#indexpluscart_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity + "_" + res.offprod[item].OffLowerPrice).css("disabled", true);
                                    $("#indexpluscart_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).removeClass("plus");
                                    $("#indexpluscart_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).addClass("colorplus");
                                    $("#listindextrashlist_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).addClass("fa fa-minus");
                                    $("#listindexpluscart_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity + "_" + res.offprod[item].OffLowerPrice).css("disabled", true);
                                    $("#listindexpluscart_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).removeClass("plus");
                                    $("#listindexpluscart_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).addClass("colorplus");
                                    for (var i = 0; i < res.offprod[item].OffQuantity; i++) {
                                        newitems.push(res.offprod[item].OffProdCode);
                                    }
                                }
                                else if (quantity > 1 && quantity < res.offprod[item].OffQuantity) {
                                    document.getElementById("indexcartprod_" + res.offprod[item].OffProdCode).innerHTML = quantity;
                                    document.getElementById("indexcartprice_" + res.offprod[item].OffProdCode).innerHTML = (quantity) * (res.offprod[item].OffLowerPrice);
                                    document.getElementById("listindexcartprod_" + res.offprod[item].OffProdCode).innerHTML = quantity;
                                    document.getElementById("listindexcartprice_" + res.offprod[item].OffProdCode).innerHTML = (quantity) * (res.offprod[item].OffLowerPrice);
                                    tp += (quantity) * (res.offprod[item].OffLowerPrice);
                                    $("#indextrashlist_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).addClass("fa fa-minus");
                                    $("#listindextrashlist_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).addClass("fa fa-minus");
                                    for (var i = 0; i < quantity; i++) {
                                        newitems.push(res.offprod[item].OffProdCode);
                                    }
                                }
                                else if (quantity == 1) {
                                    document.getElementById("indexcartprod_" + res.offprod[item].OffProdCode).innerHTML = quantity;
                                    document.getElementById("indexcartprice_" + res.offprod[item].OffProdCode).innerHTML = (quantity) * (res.offprod[item].OffLowerPrice);
                                    document.getElementById("listindexcartprod_" + res.offprod[item].OffProdCode).innerHTML = quantity;
                                    document.getElementById("listindexcartprice_" + res.offprod[item].OffProdCode).innerHTML = (quantity) * (res.offprod[item].OffLowerPrice);
                                    tp += (quantity) * (res.offprod[item].OffLowerPrice);
                                    $("#indextrashlist_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).addClass("fa fa-trash-o");
                                    $("#listindextrashlist_" + res.offprod[item].OffProdCode + "_" + res.offprod[item].OffQuantity).addClass("fa fa-trash-o");
                                    newitems.push(res.offprod[item].OffProdCode);
                                }
                            }
                        }
                        if (res.discprod.length > 0) {
                            for (var item in res.discprod) {
                                $("#ulcart").append(
                                    '<li id="licart_' + res.discprod[item].ProdUniCode + '">' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="mini-cart-thumb">' +
                                    '<a><img src="' + res.discprod[item].ProductImage + '" alt="" /></a>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="col-lg-8">' +
                                    '<div class="mini-cart-heading">' +

                                    '<h5>' + res.discprod[item].Name + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="shadowcart">' +
                                    '<div style="text-align:left;"><a id="indexminuscart_' + res.discprod[item].ProdUniCode + '_' + res.discprod[item].DiscQuantity + '_' + res.discprod[item].LowerPrice + '" onclick="deletelist(this.id)"><i id="indextrashlist_' + res.discprod[item].ProdUniCode + '_' + res.discprod[item].DiscQuantity + '" class="minus"></i></a></div>' +
                                    '<div style="text-align:center;"><span id="indexcartprod_' + res.discprod[item].ProdUniCode + '"></span></div>' +
                                    '<div style="text-align:right;"><a id="indexpluscart_' + res.discprod[item].ProdUniCode + '_' + res.discprod[item].DiscQuantity + '_' + res.discprod[item].LowerPrice + '" onclick=pluslist(this.id)><i id="indexpluscart_' + res.discprod[item].ProdUniCode + '_' + res.discprod[item].DiscQuantity + '" class="plus fa fa-plus"></i></a></div>' +
                                    '</div>' +
                                    '</div>' +


                                    '<div class="col-lg-8">' +
                                    '<h5 id="indexcartprice_' + res.discprod[item].ProdUniCode + '">' + res.discprod[item].LowerPrice + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +

                                    '</li>'
                                )
                                $("#listulcart").append(
                                    '<li id="listlicart_' + res.discprod[item].ProdUniCode + '">' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="mini-cart-thumb">' +
                                    '<a><img src="' + res.discprod[item].ProductImage + '" alt="" /></a>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="col-lg-8">' +
                                    '<div class="mini-cart-heading">' +

                                    '<h5>' + res.discprod[item].Name + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +
                                    '</div>' +
                                    '<div class="row">' +
                                    '<div class="col-lg-4">' +
                                    '<div class="shadowcart">' +
                                    '<div style="text-align:left;"><a id="listindexminuscart_' + res.discprod[item].ProdUniCode + '_' + res.discprod[item].DiscQuantity + '_' + res.discprod[item].LowerPrice + '" onclick="deletelist(this.id)"><i id="listindextrashlist_' + res.discprod[item].ProdUniCode + '_' + res.discprod[item].DiscQuantity + '" class="minus"></i></a></div>' +
                                    '<div style="text-align:center;"><span id="listindexcartprod_' + res.discprod[item].ProdUniCode + '"></span></div>' +
                                    '<div style="text-align:right;"><a id="listindexpluscart_' + res.discprod[item].ProdUniCode + '_' + res.discprod[item].DiscQuantity + '_' + res.discprod[item].LowerPrice + '" onclick=pluslist(this.id)><i id="listindexpluscart_' + res.discprod[item].ProdUniCode + '_' + res.discprod[item].DiscQuantity + '" class="plus fa fa-plus"></i></a></div>' +
                                    '</div>' +
                                    '</div>' +


                                    '<div class="col-lg-8">' +
                                    '<h5 id="listindexcartprice_' + res.discprod[item].ProdUniCode + '">' + res.discprod[item].LowerPrice + '</h5 > ' +
                                    '</div>' +
                                    '</div>' +

                                    '</li>'
                                )
                                var quantity = items.filter(x => x == res.discprod[item].ProdUniCode).length;
                                if (quantity >= res.discprod[item].DiscQuantity) {
                                    document.getElementById("indexcartprod_" + res.discprod[item].ProdUniCode).innerHTML = res.discprod[item].DiscQuantity;
                                    document.getElementById("indexcartprice_" + res.discprod[item].ProdUniCode).innerHTML = (res.discprod[item].DiscQuantity) * (res.discprod[item].LowerPrice);
                                    document.getElementById("listindexcartprod_" + res.discprod[item].ProdUniCode).innerHTML = res.discprod[item].DiscQuantity;
                                    document.getElementById("listindexcartprice_" + res.discprod[item].ProdUniCode).innerHTML = (res.discprod[item].DiscQuantity) * (res.discprod[item].LowerPrice);
                                    tp += (res.discprod[item].DiscQuantity) * (res.discprod[item].LowerPrice);
                                    $("#indextrashlist_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).addClass("fa fa-minus");
                                    $("#indexpluscart_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity + "_" + res.discprod[item].LowerPrice).css("disabled", true);
                                    $("#indexpluscart_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).removeClass("plus");
                                    $("#indexpluscart_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).addClass("colorplus");
                                    $("#listindextrashlist_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).addClass("fa fa-minus");
                                    $("#listindexpluscart_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity + "_" + res.discprod[item].LowerPrice).css("disabled", true);
                                    $("#listindexpluscart_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).removeClass("plus");
                                    $("#listindexpluscart_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).addClass("colorplus");
                                    for (var i = 0; i < res.discprod[item].DiscQuantity; i++) {
                                        newitems.push(res.discprod[item].ProdUniCode);
                                    }
                                }
                                else if (quantity > 1 && quantity < res.discprod[item].DiscQuantity) {
                                    document.getElementById("indexcartprod_" + res.discprod[item].ProdUniCode).innerHTML = quantity;
                                    document.getElementById("indexcartprice_" + res.discprod[item].ProdUniCode).innerHTML = (quantity) * (res.discprod[item].LowerPrice);
                                    document.getElementById("listindexcartprod_" + res.discprod[item].ProdUniCode).innerHTML = quantity;
                                    document.getElementById("listindexcartprice_" + res.discprod[item].ProdUniCode).innerHTML = (quantity) * (res.discprod[item].LowerPrice);
                                    tp += (quantity) * (res.discprod[item].LowerPrice);
                                    $("#indextrashlist_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).addClass("fa fa-minus");
                                    $("#listindextrashlist_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).addClass("fa fa-minus");
                                    for (var i = 0; i < quantity; i++) {
                                        newitems.push(res.discprod[item].ProdUniCode);
                                    }
                                }
                                else if (quantity == 1) {
                                    document.getElementById("indexcartprod_" + res.discprod[item].ProdUniCode).innerHTML = quantity;
                                    document.getElementById("indexcartprice_" + res.discprod[item].ProdUniCode).innerHTML = (quantity) * (res.discprod[item].LowerPrice);
                                    document.getElementById("listindexcartprod_" + res.discprod[item].ProdUniCode).innerHTML = quantity;
                                    document.getElementById("listindexcartprice_" + res.discprod[item].ProdUniCode).innerHTML = (quantity) * (res.discprod[item].LowerPrice);
                                    tp += (quantity) * (res.discprod[item].LowerPrice);
                                    $("#indextrashlist_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).addClass("fa fa-trash-o");
                                    $("#listindextrashlist_" + res.discprod[item].ProdUniCode + "_" + res.discprod[item].DiscQuantity).addClass("fa fa-trash-o");
                                    newitems.push(res.discprod[item].ProdUniCode);
                                }
                            }
                        }
                        $("#indexcartproducts").append(
                            '<div class="minicart-total fix">' +
                            '<span class="pull-left">total:</span>' +
                            '<span id="indextotalprice" class="pull-right">' + tp + '</span>' +
                            '</div>'
                        )
                        $("#listindexcartproducts").append(
                            '<div class="minicart-total fix">' +
                            '<span class="pull-left">total:</span>' +
                            '<span id="listindextotalprice" class="pull-right">' + tp + '</span>' +
                            '</div>'
                        )
                        $("#indexcartproducts").append(
                            '<div class="mini-cart-checkout">' +
                            '<a href="http://emrooz.xyz/Home/card" class="btn-common view-cart">VIEW CARD</a>' +
                            '<a href="http://emrooz.xyz/Home/address" class="btn-common checkout mt-10">CHECK OUT</a>' +
                            '</div>'
                        )
                        $("#listindexcartproducts").append(
                            '<div class="mini-cart-checkout">' +
                            '<a href="http://emrooz.xyz/Home/card" class="btn-common view-cart">VIEW CARD</a>' +
                            '<a href="http://emrooz.xyz/Home/card" class="btn-common checkout mt-10">CHECK OUT</a>' +
                            '</div>'
                        )
                        var resitems = newitems.toString();
                        var numitems = resitems.split(',');
                        localStorage.setItem("basket", newitems);
                       
                        document.getElementById("indexprodcart").innerHTML = numitems.length;
                        document.getElementById("indexprodcart").style.backgroundColor = "#e23e1d";
                        document.getElementById("listindexprodcart").innerHTML = numitems.length;
                        document.getElementById("listindexprodcart").style.backgroundColor = "#e23e1d";
                    }
                    else {
                        alert(res.prod);
                    }
                },
                error: function () {
                    Swal.fire({
                        title: '<strong>عملیات ناموفق</strong>',
                        icon: 'error',
                        html:
                            'خطا در برقراری ارتباط با سرور'
                    });
                },
                complete: function () {

                }
            })
        })
    }
    else {

        document.getElementById("indexprodcart").innerHTML = "";
        document.getElementById("indexprodcart").style.backgroundColor = "transparent";
        document.getElementById("listindexprodcart").innerHTML = "";
        document.getElementById("listindexprodcart").style.backgroundColor = "transparent";
    }
}
function pluslist(idd) {

    var values = idd.split('_');
    var val = values[1];
    var quantnum = values[2];
    var price = values[3];
    var old = localStorage.getItem("basket");
    var items = old.split(',');
    var textnum = items.filter(x => x == val).length;

    if (textnum < quantnum) {
        var old = localStorage.getItem("basket");
        if (old != null) {
            localStorage.setItem("basket", old + "," + val);
        }
        else {
            localStorage.setItem("basket", val);
        }

        if (textnum == quantnum - 1) {
            $("#indexpluscart_" + val + "_" + quantnum + "_" + price).css("disabled", true);

            $("#indexpluscart_" + val + "_" + quantnum).removeClass("plus");

            $("#indexpluscart_" + val + "_" + quantnum).addClass("colorplus");

            $("#listindexpluscart_" + val + "_" + quantnum + "_" + price).css("disabled", true);

            $("#listindexpluscart_" + val + "_" + quantnum).removeClass("plus");

            $("#listindexpluscart_" + val + "_" + quantnum).addClass("colorplus");

        }
        if (textnum == 1) {
            $("#indextrashlist_" + val + "_" + quantnum).removeClass("fa fa-trash-o");
            $("#indextrashlist_" + val + "_" + quantnum).addClass("fa fa-minus");
            $("#listindextrashlist_" + val + "_" + quantnum).removeClass("fa fa-trash-o");
            $("#listindextrashlist_" + val + "_" + quantnum).addClass("fa fa-minus");

        }
        $("#indexcartprod_" + val).html(textnum + 1);
        $("#listindexcartprod_" + val).html(textnum + 1);

        $("#indexcartprice_" + val).html((textnum + 1) * (price));
        $("#listindexcartprice_" + val).html((textnum + 1) * (price));

        var num = localStorage.getItem("basket");
        var numitems = num.split(',');
        document.getElementById("indexprodcart").innerHTML = numitems.length;
        document.getElementById("listindexprodcart").innerHTML = numitems.length;
    }
    else if (textnum == quantnum) {
        var cur = (textnum - (parseInt($("#indexcartprod_" + val).html()))) * parseInt(price);
        var cur = (textnum - (parseInt($("#listindexcartprod_" + val).html()))) * parseInt(price);
        tp += cur;
        $("#indextotalprice").html(tp);
        $("#listindextotalprice").html(tp);

        $("#indexcartprod_" + val).html(textnum);
        $("#indexcartprice_" + val).html((textnum) * (price));
        $("#indexpluscart_" + val + "_" + quantnum + "_" + price).css("disabled", true);
        $("#indexpluscart_" + val + "_" + quantnum).removeClass("plus");
        $("#indexpluscart_" + val + "_" + quantnum).addClass("colorplus");
        $("#indextrashlist_" + val + "_" + quantnum).removeClass("fa fa-trash-o");
        $("#indextrashlist_" + val + "_" + quantnum).addClass("fa fa-minus");
        $("#listindexcartprod_" + val).html(textnum);
        $("#listindexcartprice_" + val).html((textnum) * (price));
        $("#listindexpluscart_" + val + "_" + quantnum + "_" + price).css("disabled", true);
        $("#listindexpluscart_" + val + "_" + quantnum).removeClass("plus");
        $("#listindexpluscart_" + val + "_" + quantnum).addClass("colorplus");
        $("#listindextrashlist_" + val + "_" + quantnum).removeClass("fa fa-trash-o");
        $("#listindextrashlist_" + val + "_" + quantnum).addClass("fa fa-minus");
    }
    updatebadge();
}
function deletelist(idd) {
    var values = idd.split('_');
    var val = values[1];
   
    var quantnum = values[2];
    var price = values[3];
    var old = localStorage.getItem("basket");
    var items = old.split(',');
    var textnum = items.filter(x => x == val).length;

    var array = old.split(',');
    var index = array.indexOf(val);

    if (index > -1) {

        array.splice(index, 1);
    }
    else if (index < 0) {

        $("#licart_" + val).remove();
        $("#listlicart_" + val).remove();
    }
    
    if (array.length > 0) {
        localStorage.setItem("basket", array);
        document.getElementById("indexprodcart").innerHTML = array.length;
        document.getElementById("indexprodcart").style.backgroundColor = "#e23e1d";
        document.getElementById("listindexprodcart").innerHTML = array.length;
        document.getElementById("listindexprodcart").style.backgroundColor = "#e23e1d";
    }
    else if (array.length == 0) {
        
        localStorage.removeItem("basket");

        $("#indexcartproducts").empty();
        $("#indexcartproducts").removeClass("cart-dropdown");
        $("#listindexcartproducts").empty();
        $("#listindexcartproducts").removeClass("cart-dropdown");
        document.getElementById("indexprodcart").innerHTML = "";
        document.getElementById("indexprodcart").style.backgroundColor = "transparent";
        document.getElementById("listindexprodcart").innerHTML = "";
        document.getElementById("listindexprodcart").style.backgroundColor = "transparent";
    }
    if (textnum == 2) {
        $("#indextrashlist_" + val + "_" + quantnum).removeClass("fa fa-minus");
        $("#indextrashlist_" + val + "_" + quantnum).addClass("fa fa-trash-o");
        $("#listindextrashlist_" + val + "_" + quantnum).removeClass("fa fa-minus");
        $("#listindextrashlist_" + val + "_" + quantnum).addClass("fa fa-trash-o");

    }
    if (textnum > 1) {

        $("#indexcartprod_" + val).html(textnum - 1);
        $("#listindexcartprod_" + val).html(textnum - 1);

        $("#indexcartprice_" + val).html((textnum - 1) * (price));
        $("#listindexcartprice_" + val).html((textnum - 1) * (price));

        $("#indexpluscart_" + val + "_" + quantnum).addClass("plus");
        $("#indexpluscart_" + val + "_" + quantnum).removeClass("colorplus");
        $("#listindexpluscart_" + val + "_" + quantnum).addClass("plus");
        $("#listindexpluscart_" + val + "_" + quantnum).removeClass("colorplus");

    }
    if (textnum == 1) {

        $("#licart_" + val).remove();
        $("#listlicart_" + val).remove();


    }
    if (textnum == quantnum) {
        $("#indexpluscart_" + val + "_" + quantnum).addClass("plus");
        $("#listindexpluscart_" + val + "_" + quantnum).addClass("plus");

        $("#indexpluscart_" + val + "_" + quantnum).removeClass("colorplus");
        $("#listindexpluscart_" + val + "_" + quantnum).removeClass("colorplus");

    }
    updatebadge();
}
function hide() {
    document.getElementById("indexcartproducts").style.display = "none";
    document.getElementById("listindexcartproducts").style.display = "none";
}
function drop() {
    document.getElementById("indexcartproducts").style.display = "block";
    document.getElementById("listindexcartproducts").style.display = "block";
}
    //document.addEventListener('DOMContentLoaded', () => {

    //    // Unix timestamp (in seconds) to count down to
    //    var twoDaysFromNow = (new Date().getTime() / 1000) + (86400 * 2) + 1;

    //    // Set up FlipDown
    //    var flipdown = new FlipDown(twoDaysFromNow, "flipdown")

    //        // Start the countdown
    //        .start();

    //    // Do something when the countdown ends
    //    flipdown.ifEnded(() => {
    //        console.log('The countdown has ended!');
    //    });

    //})
