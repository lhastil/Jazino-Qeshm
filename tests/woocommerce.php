<?php
// Execute the actual callbacks against a small WordPress test double.
$hooks = [];
function add_filter($name, $callback, ...$args) { global $hooks; $hooks[$name] = $callback; }
function add_action(...$args) { add_filter(...$args); }
function is_checkout() { global $page; return $page === 'checkout'; }
function is_cart() { global $page; return $page === 'cart'; }
function is_wc_endpoint_url() { global $endpoint; return $endpoint; }
function wp_doing_ajax() { global $ajax; return $ajax; }
function jazino_min_kg() { return 3; }
function WC() { global $store; return $store; }
function nocache_headers() {}
function wc_get_cart_url() { return '/cart/'; }
function wp_safe_redirect($url) { global $redirect; $redirect = $url; return false; }
function remove_action($hook, $callback) { global $removed; $removed = [$hook, $callback]; }
function check($ok, $case) { if (!$ok) throw new RuntimeException($case); }

require __DIR__ . '/../src/woocommerce/cart.php';
require __DIR__ . '/../src/woocommerce/checkout.php';
$store = (object) ['cart' => new class {
    public $kg = 0;
    function is_empty() { return $this->kg === 0; }
    function get_cart_contents_count() { return $this->kg; }
}];
$page = 'checkout';
$endpoint = $ajax = false;
$_SERVER['REQUEST_METHOD'] = 'GET';
$filter = $hooks['woocommerce_checkout_get_value'];
foreach (['first_name','last_name','address_1','address_2','state','city','email','phone','postcode'] as $key) {
    check($filter('example', 'billing_' . $key) === '', $key);
}
check($filter('IR', 'billing_country') === 'IR', 'country preserved');
foreach ([0, 1, 2, 3, 4] as $kg) {
    $redirect = null;
    $store->cart->kg = $kg;
    $hooks['template_redirect']();
    check($redirect === (in_array($kg, [1,2]) ? '/cart/' : null), "weight $kg");
}
$store->cart->kg = 1;
foreach (['POST','ajax','endpoint','cart'] as $case) {
    $ajax = $case === 'ajax';
    $endpoint = $case === 'endpoint';
    $page = $case === 'cart' ? 'cart' : 'checkout';
    $_SERVER['REQUEST_METHOD'] = $case === 'POST' ? 'POST' : 'GET';
    $hooks['template_redirect']();
    check($redirect === null, $case);
    check($filter('example', 'billing_phone') === 'example', $case);
}
check($removed === ['woocommerce_check_cart_items','jazino_check_min_kg'], 'cart duplicate notice');
echo "Cart and checkout callbacks passed.\n";
