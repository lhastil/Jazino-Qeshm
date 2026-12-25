# Development and verification

[Overview](../README.md) / [Architecture](architecture.md)

## Local setup

Use Node.js 22.14 or newer and PHP 8.3 for the callback tests. No WordPress login, database or API key is needed.

~~~sh
git clone https://github.com/lhastil/Jazino-Qeshm.git
cd Jazino-Qeshm
npm run build
npm test
php tests/woocommerce.php
~~~

| Path | Purpose |
| --- | --- |
| assets/ | Original photos, Vazirmatn font and license |
| content/recipes/ | Persian directory and article snapshots |
| src/hero/ | Slide copy, styling, widget assembly and interaction |
| src/woocommerce/ | Cart and checkout hooks |
| scripts/ | Build and screenshot entry points |
| dist/ | Generated design preview and Elementor fragment |
| tests/ | Node checks and independent PHP callback tests |
| docs/screenshots/ | Live storefront screenshots |

Open dist/preview.html locally to compare slide designs. The preview has its own review controls. The timed widget is dist/elementor.html and expects the WordPress image paths. Edit source, then rebuild both files.

## Reproduce the screenshots

Run npm run screenshots with Chrome installed and an internet connection. Set CHROME_BIN if Chrome is outside the default Windows location. To capture a subset, run npm run screenshots -- home shop.

The script opens public pages in an isolated profile at 1440 × 900 and 512 × 960. It saves PNGs in .capture without modifying the live site. Check each image for loading errors, clipped text and incomplete transitions before copying it into docs/screenshots. The homepage slide may vary between runs.

## Test coverage

- The Node content checks compare directory slugs against local articles and verify Persian direction, product link markup and widget image references. They do not request external URLs.
- The slider test executes the generated JavaScript with simulated timers and checks seven slide positions across two loops. It does not measure real device frame rates.
- The PHP test calls the actual callbacks with WordPress and WooCommerce stand-ins. It covers empty carts, quantities 1 through 4, cart notices, recipient defaults and request exclusions. A passing test does not certify a payment integration.

## Staging checklist

Use a separate WordPress staging instance with the existing theme, minimum-order validation and weight meter. Confirm that only one copy of each callback is active.

1. Inspect the hero at 390, 680, 681 and 1320 px. Try touch, keyboard and slide buttons. Switch tabs and check that rotation resumes.
2. Follow a recipe to its product and back. Check the Persian title even when its historical URL differs.
3. Increase the cart from 2 to 3 kg. Check that the warning clears and checkout opens. Decrease to 2 kg and verify the cart retains its items.
4. Check guest and signed-in recipient forms. Select a province and city, then trigger a shipping refresh. Confirm the new selection and typed values survive.
5. Test payments only in a separately configured gateway sandbox. Keep customer exports, configuration files and credentials outside the repository.
