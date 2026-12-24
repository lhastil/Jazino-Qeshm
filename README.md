# Jazino Qeshm

![WordPress](https://img.shields.io/badge/WordPress-21759B?style=flat-square&logo=wordpress&logoColor=white)
![WooCommerce](https://img.shields.io/badge/WooCommerce-7952B3?style=flat-square&logo=woocommerce&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-565D92?style=flat-square&logo=php&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=flat-square&logo=javascript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-C74422?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1766A5?style=flat-square&logo=css&logoColor=white)

**A Persian seafood storefront built around two questions. What can I cook with this fish? How much should I order?**

[Visit the storefront](https://jazinoqeshm.com/) · [Explore 21 recipes](https://jazinoqeshm.com/recipes/) · [Technical notes](docs/architecture.md) · [Run locally](docs/development.md)

![Desktop hero with a wooden boat off Qeshm Island and a right-to-left shopping invitation](docs/screenshots/desktop.png)

## My role

I designed and built the storefront for a seafood business on Qeshm Island. My work covered Persian interface design, responsive front-end development, recipe navigation and custom WooCommerce behavior. I used WordPress and Elementor for publishing and kept the slider and checkout logic in code.

## From a dinner idea to a shopping cart

A shopper who knows the dish can start with [tuna ghalieh](https://jazinoqeshm.com/recipes/ghalieh-ton/) and use the ingredient link to find the fish. A shopper browsing the catch can start from a product and look up a way to cook it. The [recipe archive](content/recipes/) preserves the Persian copy and original URLs.

The next decision is quantity. A shopper with **2 kg** in the cart needs **1 kg more** to reach the store minimum. An earlier version kept showing an outdated warning after the shopper changed the quantity. I kept one live weight indicator on the cart and routed underweight checkout visits back to it. The server still checks the order before submission.

## Designing for Persian readers

![Three 390-pixel hero layouts showing the boat, fish market and recipe slides](docs/screenshots/mobile.png)

The three slides lead to the store, the fish category and the recipe directory. On desktop, the text sits beside the focal point of each photograph. At narrow widths, the image moves above the copy so Persian lines can use the whole card. The buttons, progress marks and swipe direction follow the right-to-left layout.

Both images are local browser captures of the hero component. The mobile strip places three separate 390 px renders side by side.

## Code worth exploring

| Area | Design decision | Source |
| --- | --- | --- |
| Hero | A 3-second timer, 700 ms crossfade and hidden-tab pause | [Slider behavior](src/hero/autoplay.cjs) |
| Cart | Keep the minimum-weight rule in one existing store function | [Cart hooks](src/woocommerce/cart.php) |
| Recipient form | Start with blank fields, show Persian hints on focus and preserve submitted input | [Checkout hooks](src/woocommerce/checkout.php) |
| Quality checks | Exercise the quantity boundary, form defaults, recipe links and slide sequence | [Tests](tests/) |

## Try it locally

With Node.js 22 or newer, run the following from the repository root. No npm dependencies are required.

~~~sh
npm run build
npm test
~~~

Open [dist/preview.html](dist/preview.html) in a browser after cloning. The preview includes its photos and font. To run the WooCommerce callback checks, use PHP 8.3 and run `php tests/woocommerce.php`.

## Project scope

This repository contains the custom components and a snapshot of the public recipes. The WordPress installation, theme, database, customer records and gateway configuration stay outside Git. Payments were paused at the time of this snapshot. No live transaction is part of the demo.

[Build and verification guide](docs/development.md) · [WordPress dependencies](docs/architecture.md) · [Vazirmatn font license](assets/fonts/LICENSE.txt)
