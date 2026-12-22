# vlado.pl — strona statyczna (GitHub Pages)

Statyczna wersja strony `vlado.pl` zbudowana na czystym HTML + CSS + JS,
bez WordPressa i bez build-stepu.

## Podgląd lokalny

Otwórz `index.html` w przeglądarce lub:

    python3 -m http.server 8000

i wejdź na http://localhost:8000

## Publikacja na GitHub Pages

1. Utwórz repozytorium (np. `vlado-pl`) i wrzuć zawartość tego katalogu do brancha `main`.
2. Repozytorium → Settings → Pages → Source: **Deploy from a branch**,
   Branch: `main`, Folder: `/ (root)`.
3. W Settings → Pages → Custom domain wpisz `vlado.pl` (plik `CNAME` już jest w repo).
4. W DNS u rejestratora:
   - rekordy `A` dla `vlado.pl`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - rekord `CNAME` dla `www` → `<użytkownik>.github.io`
5. Po propagacji DNS zaznacz **Enforce HTTPS**.

## Co trzeba uzupełnić

- [ ] zdjęcia: `assets/img/hero-1..3` (najlepiej 1920×1080 JPG), `assets/img/o-mnie.jpg`,
      `assets/img/galeria/*.jpg`
- [ ] biogram w sekcji `id="slide-3"` w `index.html` — wklej tekst z oryginału
- [ ] opisy w `oferta.html` (4 sekcje), jeśli mają być dosłownie jak w oryginale
- [ ] galeria: dopisz/usuń `<figure class="gallery-item" data-cat="...">`
- [ ] `og:image` na `.jpg` po wgraniu zdjęć

## Zmiany względem starej strony

- usunięto całe „Archiwum”
- na „Ofercie” zostały tylko 4 sekcje: pianista koncertujący, człowiek-orkiestra,
  Black Bat, nauka perkusji i fortepianu
- w „Galerii” usunięto kategorie: West Band, Hot Swing, Duet akordeon + fortepian
- „Kontakt” uproszczony do telefonu i e-maila
- kotwica `https://vlado.pl/#slide-3` nadal działa i prowadzi do sekcji „O mnie”

## Struktura

vlado/
├── index.html
├── oferta.html
├── galeria.html
├── kontakt.html
├── 404.html
├── CNAME
├── .nojekyll
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/
        ├── favicon.svg
        ├── placeholder.svg
        ├── hero-1.svg   (podmień na hero-1.jpg i zmień w index.html)
        ├── hero-2.svg
        ├── hero-3.svg
        └── galeria/*.jpg (podmień)