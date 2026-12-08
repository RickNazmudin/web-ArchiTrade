# ArchiTrade Design Direction

## Identity
ArchiTrade adalah komunitas trading Forex & penyedia layanan EA Copytrade asal Indonesia. Tampilan mengedepankan kesan **trading desk yang tenang, terstruktur, dan berbasis data nyata** — bukan landing page SaaS generik.

## Dials
Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

- **ENERGY 2 (Balanced):** Tegas pada hierarki angka, harga, dan aksi utama; bebas dari glow, neon, atau efek dekoratif berlebih.
- **RHYTHM 2 (Consistent with deliberate breaks):** Halaman publik memadukan komposisi split/editorial dengan daftar terstruktur (tidak mengulang grid 3 kartu identik); dashboard memakai layout kerja yang padat namun teratur.
- **MOTION 1 (Restrained):** Transisi hover/focus yang cepat dan reveal ringan; tanpa animasi loop permanen (`animate-ping`, `animate-pulse` dekoratif) dan patuh pada `prefers-reduced-motion: reduce`.

## Color Palette (2 Core + 1 Accent + Neutrals)
- **Neutrals (Trading Desk Dark):**
  - Base canvas: `#09090b` (`bg-zinc-950`)
  - Surface / Card: `#0d0d14` / `#111116`
  - Border: `rgba(255, 255, 255, 0.08)`
  - Text primary: `#fafafa` (`text-zinc-50`)
  - Text secondary: `#a1a1aa` (`text-zinc-400`, rasio > 7.5:1 di atas `#0d0d14`)
- **Core Brand (`appPrimary`):**
  - Fill / Button / Border: `#4863A0` (Steel Blue) dengan teks `#ffffff` (rasio **5.89:1** — WCAG AA PASS).
  - Accessible Text / Link on Dark (`appPrimaryText`): `#7B9AE0` (rasio **7.14:1** di atas `#09090b` — WCAG AA PASS).
- **Deliberate Accent (`appAccent`):**
  - `#D4A843` (Muted Gold, rasio **8.98:1** di atas `#09090b`) — digunakan hemat untuk penanda tier/status penting saja.

## Typography
- **Sans (`Plus Jakarta Sans` / `Inter` fallback):** Keterbacaan tinggi untuk UI berbahasa Indonesia dan angka finansial, dipasangkan dengan `tabular-nums` pada harga, persentase, dan saldo.
- **Hierarchy:** Judul tegas tanpa gradient teks; label navigasi dan status menggunakan sentence/title case yang jelas tanpa tracking huruf berlebihan.

## Radius & Elevation
- **Radius:** `rounded-xl` (12px) untuk kartu/panel, `rounded-lg` (8px) untuk tombol, input, dan badge status. Hindari `rounded-full` massal pada semua kontrol.
- **Elevation:** Permukaan duduk rata di atas canvas dengan border tipis `1px`; bayangan hanya dipakai pada elemen melayang (dropdown/modal/sticky header).
