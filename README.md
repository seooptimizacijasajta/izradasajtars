# izradasajta.rs

Trojezični (SR / EN / DE) statički sajt agencije Izrada Sajta, generisan Python skriptom.

## Build
```
python3 build.py     # gradi ./public
python3 localize.py  # gradi ./public-local (pregled sa diska)
```

## Upload
Sadržaj foldera `public/` (uključujući `.htaccess`) otpremiti u `public_html` na cPanel serveru.

## Struktura
- `build.py` – generator
- `content/{sr,en,de}/` – tekstovi stranica i bloga
- `src/` – CSS i JS
