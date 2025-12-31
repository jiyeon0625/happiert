$(function () {
    let scrollLast = 0;

    $(window).scroll(function () {
        let scrollCurrent = $(window).scrollTop()
        if (scrollCurrent >= scrollLast) {
            $('.headerwrap').css({
                top: '50px',
                opacity: '0'
            })
        } else {
            $('.headerwrap').css({
                top: '0px',
                opacity: '1'
            })
        }
        scrollLast = scrollCurrent

    })

    $('.gotop').click(function (){
        $('html, body').animate({
            scrollTop: 0
        }, 1000)
    })

})

