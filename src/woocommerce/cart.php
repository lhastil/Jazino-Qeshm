<?php
// Companion to the existing Jazino minimum-order snippet.
add_action( 'template_redirect', function () {
    if ( ! function_exists( 'jazino_min_kg' ) || ! function_exists( 'WC' ) || ! WC()->cart || wp_doing_ajax() || 'GET' !== $_SERVER['REQUEST_METHOD'] ) {
        return;
    }
    if ( is_cart() ) {
        remove_action( 'woocommerce_check_cart_items', 'jazino_check_min_kg' );
        return;
    }
    if ( is_checkout() && ! is_wc_endpoint_url() && ! WC()->cart->is_empty() && WC()->cart->get_cart_contents_count() < jazino_min_kg() ) {
        nocache_headers();
        if ( wp_safe_redirect( wc_get_cart_url() ) ) {
            exit;
        }
    }
}, 5 );
