# Architecture and integration boundaries

[Project overview](../README.md) / [Development guide](development.md)

## Two separate runtimes

Node produces static files on the developer machine. WordPress runs the PHP callbacks and serves the Elementor widget. The browser handles slide transitions and field hints. There is no build server or deployment action in this repository.

~~~mermaid
flowchart LR
  A[Photos and Persian copy] --> B[Local Node build]
  B --> C[Standalone preview]
  B --> D[Elementor HTML fragment]
  D -. Manual integration .-> E[WordPress storefront]
  F[WooCommerce callbacks] -. Code Snippets .-> E
  E --> G[Shopper browser]
~~~

## Hero assembly

[preview.cjs](../src/hero/preview.cjs) contains the slide data and responsive design. It embeds the photographs and Vazirmatn font in a standalone review page. [widget.cjs](../src/hero/widget.cjs) extracts the cards and scopes their styles under the widget ID. [uploads.cjs](../src/hero/uploads.cjs) replaces inline photos with three WordPress media paths. [autoplay.cjs](../src/hero/autoplay.cjs) adds the production interaction code.

The extraction stage depends on the preview markup. After changing a selector or moving a tag, rebuild and inspect both outputs. The upload mapping also depends on slide order. A different WordPress library needs its own media paths.

The 680 px breakpoint uses the container width. A narrow Elementor column can therefore use the mobile composition on a wide screen. Slides occupy one grid cell. Opacity controls the crossfade while inactive slides are inert and ignore pointer events. A timer restarts after navigation and stops while the document is hidden. Arrow keys, slide buttons and horizontal swipes provide manual navigation.

## Cart and checkout

The store represents one kilogram as one quantity unit. Product weight metadata and cart quantity are distinct in WooCommerce. This implementation depends on the store convention and needs revision before introducing products sold by piece.

| Request | Behavior |
| --- | --- |
| Cart GET | Remove the redundant minimum-order notice for this request. The theme displays the live weight meter. |
| Checkout GET below 3 kg | Redirect a nonempty cart to the cart URL before the form renders. |
| Checkout GET at or above 3 kg | Let WooCommerce render checkout. Clear initial recipient values and leave the country unchanged. |
| Checkout submissions, AJAX and order endpoints | Preserve submitted values and leave validation and order handling to WooCommerce and the store rules. |

The [cart companion](../src/woocommerce/cart.php) requires the existing Jazino minimum-order snippet, including jazino_min_kg() and jazino_check_min_kg(). It also assumes the separate live meter is present. The redirect alone cannot enforce the minimum on order submission.

The [recipient customization](../src/woocommerce/checkout.php) targets the classic checkout form used by Byno. It uses the WooCommerce value filter and attaches hints to billing fields after checkout refreshes. The city prompt applies when the province is empty. The initial display filter does not delete saved profiles. Browser autofill can still supply information independently.

## Content boundary

The 21 HTML articles and directory are public snapshots. They retain the original Persian titles, WordPress slugs and links back to the store. A historical slug may differ from the current dish title. The theme supplies page styling and product-side links. Refresh the snapshots separately after editorial changes.

The PHP files consolidate the custom behavior for review. The live store already has equivalent hooks. Loading another copy could register duplicate callbacks.
