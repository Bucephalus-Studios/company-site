# Bucephalus Studios website

The source for [bucephalusstudios.com](https://bucephalusstudios.com), the website of Bucephalus Studios LLC, a solo indie game studio from Columbus, Ohio, and home of [CultGame](https://store.steampowered.com/app/2345980/CultGame/).

## How it's hosted

The site is served by **GitHub Pages** from the `main` branch. Every push to `main` triggers GitHub's Jekyll build, and the site updates within a minute or two. The domain is registered with Porkbun and points at GitHub Pages (see `CNAME`).

## How it's put together

Each page is a plain HTML file with a short front matter block at the top. Jekyll wraps it in the shared layout when it builds the site.

```
_layouts/default.html   page skeleton: <head>, header, page content, footer
_includes/head.html     stylesheets, title, description, and link-preview tags
_includes/header.html   logo, nav bar, Ko-fi button, newsletter signup popup
_includes/footer.html   copyright, visitor counter, scripts
_config.yml             site title, default description, and default preview image
```

So a change to the nav bar, footer, or anything in `<head>` is made once in `_includes/` and shows up on every page.

A page's front matter looks like this:

```yaml
---
layout: default
title: "Games"                    # shown as "Bucephalus Studios - Games"
description: "..."                # search results and link previews
image: "/path/to/preview.png"     # optional, link-preview image
scripts:                          # optional, extra scripts for this page only
  - js/github-repos.js
---
```

The copyright year in the footer updates itself whenever the site is rebuilt.

## Previewing locally

Because pages use Jekyll includes, opening an HTML file directly in a browser shows the raw `{% include %}` tags. To preview the real site, build it with the same Jekyll version GitHub Pages uses. The `Gemfile` pins those versions through the `github-pages` gem.

One-time setup (Ubuntu 22.04, whose Ruby 3.0 needs Bundler 2.5):

```sh
sudo apt install ruby-full
gem install --user-install bundler -v 2.5.23
export PATH="$HOME/.local/share/gem/ruby/3.0.0/bin:$PATH"   # also add this line to ~/.bashrc
bundle config set --local path vendor/bundle                # keep gems inside the project
bundle install
```

Then, each time:

```sh
bundle exec jekyll serve
```

and open http://localhost:4000. It rebuilds whenever you save a file; just refresh the browser. Or push to `main` and check the live site.

GitHub Pages occasionally updates its versions. To catch up, run `bundle update github-pages`.

The Software page's repo cards come from GitHub's API, which Jekyll asks for each time it builds. Without a token that's limited to 60 requests an hour, and each build uses a few of them, so after many rebuilds the repo cards can go missing locally until the hour is up. To lift the limit, set `JEKYLL_GITHUB_TOKEN` to a GitHub personal access token (no scopes needed for public repos) before running `jekyll serve`. The live site isn't affected.

## Other pieces

- **Software page:** the sections and what goes in them are listed in `_data/software.yml`. Tools like gship are written out there by hand. Repos come from GitHub: every public repo in the Bucephalus-Studios org tagged with a section's `github_topic` (`cpp-library` for C++ Libraries) gets a card automatically. GitHub Pages fetches the repo list each time it builds the site, so stars and dates are as of the last push. Each section's heading is a cooltext.com image in `assets/images/headings/`.
- **Product cards:** `_includes/product-card.html` draws every card. `repo-card.html` (GitHub repos) and `tool-card.html` (hand-written tools) turn their data into its parameters. For another kind of product, add another include that does the same.
- **Library docs:** `softwareDocs/` holds Doxygen output. The stevensStringLib docs are pushed here automatically by a GitHub Action in that library's repo.
- **CultGame page and press kit:** `cultgame.html` is for players at the top and holds the press kit at `cultgame.html#press`. The old `cultgame-press-kit.html` just redirects there, so links already sent to press keep working. Assets live under `downloads/pressKits/`. Don't rename or move files in there: forum posts and articles may link to them directly. After adding to the kit, rebuild the zip from `downloads/pressKits/` with `rm CultGame-Press-Kit.zip && zip -r -X CultGame-Press-Kit.zip CultGame-Press-Kit`, then update the size shown twice on `cultgame.html`. GitHub rejects files over 100MB, so keep trailers on YouTube rather than in the zip.
- **itch.io widget:** `_includes/itch-widget.html` holds the snippet from the itch project's Distribute page. Use `{% include itch-widget.html %}` to place it on a page.
- **Analytics:** Metricool (`assets/js/metricool.js`) and a hits.sh visitor counter in the footer.
- **Newsletter:** the signup popup in the header posts to the "Bucephalus Studios" Mailchimp audience.
