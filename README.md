# Packing screen demo

A clickable demo of a live packing room screen, in Thai with an English switch.
Every order is made up. The page is not connected to ZORT.

- `index.html` is the whole page. There is no build step.
- Orders and photos are saved only in the browser of the device that opens it.
- The login is for show: this repository is public, so anyone can read the password check in `index.html`. Never put real orders or customer details here.
- Login times and packing times are also saved only on that one device.
- Never put a ZORT API key in this repository: anyone who can open the page could read it.

The page is published with GitHub Pages: Settings > Pages > Deploy from a branch > `claude/project-thread-tr9q0p` / root.
