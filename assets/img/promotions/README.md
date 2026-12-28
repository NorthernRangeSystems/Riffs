# Running a sale on riffs.ca

**No banner in this folder = no sale.** The site shows its normal homepage, with
no sale content anywhere.

## Start a sale

Upload one image to this folder named exactly **`sale-banner`**, for example
`sale-banner.png` or `sale-banner.jpg`. No code changes are needed. Usually within
about 10 minutes:

- the banner appears at the top of the homepage, in place of the logo;
- the red bar at the top says a sale is on;
- Sale buttons appear in the header and phone menu.

Tapping any of these opens a larger view. Nothing pops up by itself, which keeps
the page easy to use and follows Google's advice on popups.

- Type the name in lowercase. Accepted endings: `.avif`, `.webp`, `.png`, `.jpg`, `.jpeg`,
  `.svg` or `.gif` (`.JPG`, `.JPEG` and `.PNG` work too). iPhone `.HEIC` photos do
  not work; save them as JPG first.
- Keep only **one** `sale-banner` file here. If there are several, the first in
  the order above is used, so an old `.png` would hide a new `.jpg`.
- Put the offer details and end date on the artwork, in large, readable text.
- Any shape works. Aim for about 1200 px wide and under 500 KB so it loads
  quickly on mobile data.

## Change a sale

Delete the old `sale-banner` file and upload the new one.

## End a sale

**Delete the `sale-banner` file.** The site returns to normal. Uploading a new
copy of the website does not remove an old banner, so delete it yourself.

## Google results

The page title, description and social preview are written to work all year.
Leave them alone during a sale: Google can take days or weeks to pick up a
change, so sale wording there often outlives the sale.

## Tracking

Google Analytics (GA4) records `view_promotion` when the banner is shown,
`select_promotion` when it is opened or its links are used, and `close_promotion`
when it is closed, plus `select_store`, `phone_click`,
`get_directions`, `email_click` and `newsletter_open` across the site.
