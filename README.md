# Dividend-Ex.de — Deployment Guide

## Projektstruktur

```
dividend-ex/
├── index.html          ← Hauptseite
├── css/
│   └── style.css       ← Alle Styles
├── js/
│   └── main.js         ← Interaktionen
└── README.md           ← Diese Datei
```

## Option 1: Vercel (empfohlen — am einfachsten)

1. Erstelle ein GitHub-Repository und pushe diesen Ordner
2. Gehe zu [vercel.com](https://vercel.com) → "Add New Project"
3. Verbinde dein GitHub-Repo
4. Klicke "Deploy" — fertig
5. Unter Settings → Domains: `dividend-ex.de` hinzufügen
6. Bei deinem Domain-Registrar: DNS-Einträge auf Vercel zeigen lassen

**Vercel ist kostenlos** für statische Seiten und hat automatisches HTTPS + CDN.

## Option 2: Netlify

1. Gehe zu [netlify.com](https://netlify.com)
2. Drag & Drop den ganzen `dividend-ex/` Ordner auf die Netlify-Oberfläche
3. Custom Domain unter Site Settings → Domain Management hinzufügen

## Option 3: Cloudflare Pages

1. GitHub-Repo verbinden unter [pages.cloudflare.com](https://pages.cloudflare.com)
2. Build Command: (leer lassen — ist statisch)
3. Output Directory: `/`
4. Domain über Cloudflare DNS verwalten (am schnellsten wenn Domain schon bei CF liegt)

## DNS-Einrichtung (für alle Optionen)

Bei deinem Registrar (z.B. IONOS, Strato, Namecheap):

```
Typ      Name    Wert
──────   ─────   ────────────────────
A        @       76.76.21.21          (Vercel-Beispiel)
CNAME    www     cname.vercel-dns.com (Vercel-Beispiel)
```

Die genauen Werte bekommst du vom jeweiligen Hosting-Anbieter nach dem Deployment.

## Nächste Schritte

- [ ] Newsletter-Service anbinden (ConvertKit, Mailchimp, oder Buttondown)
- [ ] Analytics einrichten (Plausible.io oder Fathom — DSGVO-konform!)
- [ ] Impressum & Datenschutz-Seiten erstellen (Pflicht in DE)
- [ ] Open Graph Bild erstellen für Social Sharing
- [ ] Favicon als .ico und .png ergänzen
- [ ] robots.txt und sitemap.xml hinzufügen
