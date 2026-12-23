# Jazino Qeshm

Custom work for [جزینو قشم](https://jazinoqeshm.com/), a Persian WooCommerce seafood store.

## Hero
Open outputs/Jazino-Hero.html for the standalone design preview. The Elementor widget in work/autoplay.txt uses the WordPress uploads paths on the live site. The three photos are in assets. See work/font-license.txt for Vazirmatn.

Rebuild and test from the project root using Node.js, with no npm dependencies.

    node work/hero.cjs
    node work/build.cjs
    node work/opt.cjs
    node work/auto.cjs
    node work/checktime.cjs

## Recipes
The recipes directory contains the public directory and 21 Persian articles exported from the live store. Filenames preserve WordPress slugs. Links open the live site. Styling comes from the theme.

## WooCommerce
The PHP files consolidate changes made in Code Snippets during this session. The cart adjustment depends on the existing minimum-weight validation functions and live cart meter. Checkout uses the Byno classic form, Persian hints and blank initial recipient fields. Avoid loading duplicate hooks alongside the existing live snippets.

## Scope
A full restore also needs the original WordPress installation, theme, plugins, media, page builder settings and database. These are maintained separately. This repository excludes customer and order data, credentials, and payment configuration. Pushing changes does not deploy them to WordPress.
