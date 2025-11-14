$(".slider-achieved-excellence").slick({
  infinite: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  arrows: false,
  autoplaySpeed: 5000,
  asNavFor: ".excellence-content",
});
$(".excellence-content").slick({
  infinite: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  arrows: false,
  autoplaySpeed: 5000,
  asNavFor: ".slider-achieved-excellence",
});
$(".arrow-btn.right-btn").on("click", function (e) {
  e.preventDefault();
  $(".slider-achieved-excellence").slick("slickNext");
});
$(".arrow-btn.left-btn").on("click", function (e) {
  e.preventDefault();
  $(".slider-achieved-excellence").slick("slickPrev");
});
$(".slider-spotlight").slick({
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  arrows: false,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
});
$(".spotlight .arrow-btn.right-btn").on("click", function (e) {
  e.preventDefault();
  $(".slider-spotlight").slick("slickNext");
});
$(".spotlight .arrow-btn.left-btn").on("click", function (e) {
  e.preventDefault();
  $(".slider-spotlight").slick("slickPrev");
});
if ($(".slider-holistic-learning").length) {
  var $slider = $(".slider-holistic-learning")
    .on("init", function (slick) {
      $(".slider-holistic-learning").fadeIn(1000);
    })
    .slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      autoplay: true,
      autoplaySpeed: 3000,
  arrows: false,
      asNavFor: ".slider-holistic-learning-thumb",
    });
  var $slider2 = $(".slider-holistic-learning-thumb")
    .on("init", function (slick) {
      $(".slider-holistic-learning-thumb").fadeIn(1000);
    })
    .slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      asNavFor: ".slider-holistic-learning",
      dots: false,
      arrows: false,
      //centerMode: true,
      focusOnSelect: true,
    });
  //remove active class from all thumbnail slides
  $(".slider-holistic-learning-thumb .slick-slide").removeClass("slick-active");
  //set active class to first thumbnail slides
  $(".slider-holistic-learning-thumb .slick-slide")
    .eq(0)
    .addClass("slick-active");
  // On before slide change match active thumbnail to current slide
  $(".slider-holistic-learning").on(
    "beforeChange",
    function (event, slick, currentSlide, nextSlide) {
      var mySlideNumber = nextSlide;
      $(".slider-holistic-learning-thumb .slick-slide").removeClass(
        "slick-active"
      );
      $(".slider-holistic-learning-thumb .slick-slide")
        .eq(mySlideNumber)
        .addClass("slick-active");
    }
  );
}
$(".arrow-btn.right-btn").on("click", function (e) {
  e.preventDefault();
  $(".slider-holistic-learning").slick("slickNext");
});
$(".arrow-btn.left-btn").on("click", function (e) {
  e.preventDefault();
  $(".slider-holistic-learning").slick("slickPrev");
});
$(document).ready(function () {
  $(".middle-zoom-slider").slick({
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    speed: 500,
    // autoplaySpeed: 3000,
    // autoplay: true,
    centerMode: true,
    centerPadding: "0",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 770,
        settings: {
          slidesToShow: 2,
          centerMode: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
    ],
  });
});

$(".partial-view-slider").slick({
  dots: false,
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  infinite: true,
  centerMode: true,
  centerPadding: "100px",
  autoplaySpeed: 3000,
  autoplay: true,
arrows: false,
  responsive: [
    {
      breakpoint: 1500,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 1030,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        centerPadding: "0",
      },
    },
  ],
});
$(".partial-slider-arrow .partial-slider-right-btn").on("click", function (e) {
  e.preventDefault();
  $(".partial-view-slider").slick("slickNext");
});
$(".partial-slider-arrow .partial-slider-left-btn").on("click", function (e) {
  e.preventDefault();
  $(".partial-view-slider").slick("slickPrev");
});

$(".next-generation-slider").slick({
  infinite: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  arrows: false,
  autoplaySpeed: 3000,
});
$(".spotlight .right-btn").on("click", function (e) {
  e.preventDefault();
  $(".next-generation-slider").slick("slickNext");
});
$(".spotlight .left-btn").on("click", function (e) {
  e.preventDefault();
  $(".next-generation-slider").slick("slickPrev");
});

// custom navigation scroll css start
var sticky_header = $("#header");
var headerOffset = sticky_header.offset().top;
var mobile_sticky_header = $(".mobile-sticky-header");
var navOffset = mobile_sticky_header.offset().top;
$(window).scroll(function () {
  if ($(window).scrollTop() > headerOffset) {
    sticky_header.addClass("sticky");
    mobile_sticky_header.addClass("top-bar-fixed");
  } else {
    sticky_header.removeClass("sticky");
    mobile_sticky_header.removeClass("top-bar-fixed");
  }
});
// custom navigation scroll css end