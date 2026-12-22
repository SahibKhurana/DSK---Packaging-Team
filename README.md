# Packing screen demo

A clickable demo of a live packing room screen, in Thai with an English switch.
Every order is made up. The page is not connected to ZORT.

- `index.html` is the whole page. There is no build step.
- `vendor/` holds the barcode reader ([zxing-wasm](https://github.com/Sec-ant/zxing-wasm) 3.1.9, MIT licence). Photos are read on the device and are not sent anywhere.
- Packing order: tick items, photograph the open box, print and stick the label, photograph the parcel, confirm. The parcel barcode must match the order, or the admin checks it.
- The live camera reads barcodes by itself for returns. If the camera is blocked, a saved picture can be used.
- Before pickup, workers count parcels per channel. The admin sets pickup times in Overview and gets up to 5 random photo checks a day.
- Every change to an order is kept in History for 3 weeks and can be undone. Lost parcels need the admin.
- Orders and photos are saved only in the browser of the device that opens it.
- The login is for show: this repository is public, so anyone can read the password check in `index.html`. Never put real orders or customer details here.
- Login times and packing times are also saved only on that one device.
- Never put a ZORT API key in this repository: anyone who can open the page could read it.

The page is published with GitHub Pages: Settings > Pages > Deploy from a branch > `claude/project-thread-tr9q0p` / root.
