setTimeout(function () {
    let accordion = (function($){

        let $accordion = $('.ccb-js-accordion');
        let $accordion_header = $accordion.find('.ccb-js-accordion-header');
        let $accordion_item = $('.ccb-js-accordion-item');

        let settings = {
            speed: 400,
            oneOpen: false
        };

        return {
            init: function($settings) {
                $accordion_header.on('click', function() {
                    accordion.toggle($(this));
                });

                $.extend(settings, $settings);

                if(settings.oneOpen && $('.ccb-js-accordion-item.ccb-active').length > 1) {
                    $('.ccb-js-accordion-item.ccb-active:not(:first)').removeClass('ccb-active');
                }

                $('.ccb-js-accordion-item.ccb-active').find('> .ccb-js-accordion-body').show();
            },
            toggle: function($this) {

                if(settings.oneOpen && $this[0] != $this.closest('.ccb-js-accordion').find('> .ccb-js-accordion-item.ccb-active > .ccb-js-accordion-header')[0]) {
                    $this.closest('.ccb-js-accordion')
                        .find('> .ccb-js-accordion-item')
                        .removeClass('ccb-active')
                        .find('.ccb-js-accordion-body')
                        .slideUp()
                }

                $this.closest('.ccb-js-accordion-item').toggleClass('ccb-active');
                $this.next().stop().slideToggle(settings.speed);
            }
        }
    })(jQuery);

    jQuery(document).ready(function(){
        accordion.init({ speed: 300, oneOpen: true });
    });

}, 4000);