<?php
add_filter( 'woocommerce_checkout_get_value', function ( $value, $key ) {
    if ( ! is_checkout() || is_wc_endpoint_url() || wp_doing_ajax() || 'GET' !== $_SERVER['REQUEST_METHOD'] ) {
        return $value;
    }
    $recipient = array(
        'billing_first_name', 'billing_last_name', 'billing_state', 'billing_city',
        'billing_address_1', 'billing_address_2', 'billing_postcode', 'billing_phone', 'billing_email'
    );
    return in_array( $key, $recipient, true ) ? '' : $value;
}, 100, 2 );

add_action( 'wp_footer', function () {
    if ( ! function_exists('is_checkout') || ! is_checkout() || is_wc_endpoint_url() ) return;
    ?>
    <style>
    body.woocommerce-checkout form input.jazino-hint::placeholder { color: transparent !important; opacity: 0 !important; }
    body.woocommerce-checkout form input.jazino-hint:focus::placeholder { color: #647484 !important; opacity: 1 !important; font-size: 13px; }
    </style>
    <script>
    (() => {
        const hints = {
            first_name: 'مثلاً سارا', last_name: 'مثلاً احمدی',
            state: 'استان را انتخاب کنید', city: 'شهر را انتخاب کنید',
            address_1: 'خیابان، کوچه، پلاک، طبقه و واحد',
            postcode: 'کد پستی ۱۰ رقمی بدون خط تیره',
            phone: '09xxxxxxxxx', email: 'name@example.com'
        };
        function showHints() {
            for (const [key, hint] of Object.entries(hints)) {
                const field = document.getElementById('billing_' + key);
                if (field && field.matches('input:not([type=hidden])')) {
                    field.placeholder = hint;
                    field.classList.add('jazino-hint');
                }
            }
        }
        showHints();
        if (window.jQuery) jQuery(document.body).on('updated_checkout country_to_state_changed', showHints);
        <?php if ('GET' === $_SERVER['REQUEST_METHOD']) : ?>
        function cityPrompt() {
            const state = document.getElementById('billing_state');
            const city = document.getElementById('billing_city');
            if (!state || state.value || !city || city.tagName !== 'SELECT') return;
            let option = Array.from(city.options).find(o => o.value === '');
            if (!option) {
                option = new Option('شهر را انتخاب کنید', '');
                city.prepend(option);
            }
            option.text = 'شهر را انتخاب کنید';
            city.value = '';
        }
        window.addEventListener('load', cityPrompt);
        if (window.jQuery) jQuery(document.body).on('updated_checkout', cityPrompt);
        <?php endif; ?>
    })();
    </script>
    <?php
}, 99 );
