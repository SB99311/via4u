# Via4U svetainė (via4u.lt)

Statinė svetainė: HTML, CSS ir šiek tiek JavaScript. Jokio serverio ar duomenų bazės nereikia.

## Failai
- `index.html`: pagrindinis puslapis
- `mokymai.html`: visi mokymai su filtru
- `apie.html`: apie mokymų vedėją
- `kontaktai.html`: užklausos forma
- `404.html`: puslapis nerastas
- `assets/css/style.css`: visi stiliai
- `assets/js/main.js`: meniu, taškų animacija, filtras, forma
- `assets/img/`: logotipas ir favicon
- `CNAME`: domenas GitHub Pages talpinimui

## Talpinimas su GitHub Pages
1. Sukurti repozitoriją, įkelti visus failus.
2. Settings → Pages → Source: „Deploy from a branch“, šaka `main`, aplankas `/ (root)`.
3. Custom domain: `via4u.lt`, pažymėti „Enforce HTTPS“ (kai atsiras).
4. Domeno tiekėjo DNS nustatymuose:
   - 4 įrašai `A` vardui `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` vardui `www`: `<github-vartotojas>.github.io`

## Užklausos forma
Dabar forma demonstracinė (`action="#"`), nieko nesiunčia. Kad laiškai ateitų į el. paštą,
reikia formų paslaugos (pvz. Formspree): į `kontaktai.html` formos `action` įrašyti jos adresą.
El. paštas `info@via4u.lt` puslapyje yra laikinas, pakeisti tikru.

## Ką dar reikia pakeisti
- `[X]` vietas (trukmė, dalyviai, patirtis) ir pavyzdines mokymų temas
- Atsiliepimus ir „Apie“ tekstą
- Nuotrauką puslapyje „Apie“
