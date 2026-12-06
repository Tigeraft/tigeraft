# tigeraft.com

Üks HTML-fail (`index.html`) koos fondide ja piltidega. Taustasüsteemi, küpsiseid ega jälgimist ei ole.

## Mida kus muuta

| Mida | Kus |
|---|---|
| Hinnad kalkulaatoris | `index.html` skripti alguses: `const HIND = {...}` (lisaleht, teine keel, tekstid, hoolduspakett) |
| Eestikeelsed tekstid | otse HTML-is |
| Ingliskeelsed tekstid | `index.html` skriptis: `const EN = {...}` (sama võtmega nagu HTML-i `data-i`) |
| Telefon ja e-post | otsige failist `5885 3056` ja `info@tigeraft.com` |
| Jagamispilt (Facebook, WhatsApp) | `og.png` (1200 × 630) |

## Üleslaadimine GitHub Pagesi

1. Looge GitHubis hoidla (nt `tigeraft`) ja laadige üles **kõik selle kausta failid**.
2. *Settings → Pages → Deploy from a branch*, haru `main`, kaust `/ (root)`.
3. Oma domeen: *Settings → Pages → Custom domain* → `tigeraft.com`, seejärel lisage domeeni DNS-i
   A-kirjed `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   ja lülitage sisse *Enforce HTTPS*.

## Kui ettevõte on registreeritud

Lisage jalusesse (`<footer>`) ettevõtte nimi ja registrikood ning soovi korral
`index.html` alguses olevasse struktureeritud andmete plokki (`"legalName"`).

Fondid: Outfit ja Instrument Sans (SIL Open Font License), kaustas `assets/fonts/`.
