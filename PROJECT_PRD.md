# PROJECT_PRD.md — TPV eCommerce (Spain)

> Source of truth for this project. Antigravity and any future contributor
> should read this file first, before any new task, to stay aligned with
> scope, structure, and rules — do not re-derive these from chat history.

## 1. What this is

A B2C/B2B eCommerce website for a single-owner business in Spain selling TPV
(Point of Sale) hardware and software: POS terminals, thermal/kitchen
printers, barcode scanners, cash drawers, payment terminals, scales, POS
software licenses, self-ordering kiosks, and bundle packs. Not a marketplace
— one seller, wholesale-to-retail model. Reference/benchmark: comercialtpv.com,
but built on a more modern stack.

Customers: restaurant/bar owners, retail shop owners, IT resellers (B2B bulk),
warehouse/logistics managers.

## 2. Tech stack (do not deviate without asking)

- Frontend: Next.js 14, App Router, TypeScript, Tailwind CSS
- State: Zustand (cart, checkout flow)
- Forms: React Hook Form + Zod
- Backend (separate, not built by Antigravity in this phase): Laravel 12 +
  Filament (admin), PostgreSQL, Redis, Meilisearch
- Payments (Phase 1, Spain): Stripe (card), Redsys, Bizum, Sequra (BNPL)
- Legal e-invoicing: VeriFactu (required from Day 1), TicketBAI (SEO page
  only in Phase 1, full compliance is Phase 2 via Odoo)
- Hosting: Hetzner Cloud (EU/GDPR)

## 3. Design system (locked, client-confirmed)

| Role | Color | Hex |
|---|---|---|
| Primary (site) | Deep Navy | `#0F172A` |
| Secondary/CTA | Orange | `#F97316` |
| Background | Off-white | `#F8FAFC` |
| Links/Interactive | Sky Blue | `#0EA5E9` |
| Success | Green | `#22C55E` |
| Warning | Yellow | `#FACC15` |
| Error | Red | `#EF4444` |

- Customer-facing surfaces (site + portal): light theme, navy/white/orange.
- Admin dashboard: dark theme, navy/charcoal background, orange accents.
- UI language: Spanish (Spain, not LatAm). Prices always show 21% IVA
  breakdown, not just a final total.
- Stitch project ID for design reference: `2444572083650778697`.

## 4. Route map (build in this order — see Antigravity prompt sequence)

### Public site
```
/                              Homepage
/categoria/[slug]              Category listing
/categoria/[slug]/[sub]        Sub-category listing
/producto/[slug]                Product detail
/buscar                        Search results
/marca/[brand]                  Brand page
/carrito                        Cart
/pago/contacto                  Checkout step 1
/pago/direccion                 Checkout step 2
/pago/envio                     Checkout step 3
/pago/pago                      Checkout step 4
/pago/confirmar                 Checkout step 5
/pedido/confirmacion            Order confirmation
/quienes-somos                  About us
/contacto                       Contact
/blog, /blog/[slug]             Blog
/verifactu                      VeriFactu info
/ticketbai                      TicketBAI info
/financiacion                   Financing / Sequra calculator
/distribuidores                 B2B registration
/planes                         Subscription plans
/comparar                       Product comparison tool
/configurador                   Smart POS configurator
/solicitar-presupuesto          Quote builder
/centro-de-ayuda                Knowledge base
/descargas                      Download center
/reservar-cita                  Book technician appointment
/politica-devoluciones, /envios, /metodos-de-pago,
/preguntas-frecuentes, /politica-de-privacidad,
/politica-de-cookies, /aviso-legal    → all use InfoPageTemplate
```

### Customer portal (auth-protected)
```
/mi-cuenta                      Dashboard
/mi-cuenta/pedidos              Order history + my hardware
/mi-cuenta/garantias            Warranty registration
/mi-cuenta/licencias            Software license renewal
/mi-cuenta/formacion            Training video library
/mi-cuenta/mantenimiento        Maintenance history
/mi-cuenta/suscripcion          Subscription management
/soporte, /soporte/[ticketId]   Support tickets
```

### Admin panel (auth-protected, dark theme)
```
/admin                          Dashboard
/admin/productos                Product management
/admin/categorias               Category management
/admin/pedidos                  Order management
/admin/clientes                 Customer management
/admin/promociones              Promotions
/admin/banners                  CMS banners
/admin/blog                     Blog management
/admin/reportes                 Reports
/admin/configuracion            Settings
/admin/b2b                      B2B management
/admin/tickets                  Support ticket queue
/admin/presupuestos             Quote requests
/admin/citas                    Appointment calendar
/admin/suscripciones            Subscription & billing
/admin/garantias                Warranty records
/admin/centro-de-ayuda          KB/download center CMS
/admin/auditoria                Audit log viewer
```

## 5. Shared components (build once, reuse everywhere)

`Header`, `Footer`, `ProductCard`, `Button` (primary/secondary), `Badge`
(status), `AccountSidebar`, `AdminSidebar`, `InfoPageTemplate` (for all
legal/static pages), `CheckoutProgressIndicator`, `DataTable` (for admin
lists — sort/filter/search).

## 6. Hard rules for AI agents working on this repo

1. **Do not invent payment or invoicing logic.** Stripe/Redsys/Bizum/Sequra
   checkout and VeriFactu invoice generation must be stubbed with a clearly
   marked `// TODO: connect to Laravel payment/invoicing API` comment. This
   logic touches real money and legally-mandated Spanish tax compliance —
   it gets built and reviewed separately by a backend developer.
2. **Use mock/local JSON data** for products, orders, customers, tickets
   etc. until a real backend API exists. Don't fabricate a fake backend
   that "just works" — it hides what still needs real integration.
3. **Legal/info pages share one template** (`InfoPageTemplate`) — do not
   duplicate layout code across Privacy Policy, Cookies, Returns, Shipping,
   Payment Methods, FAQ, TicketBAI, Legal Notice.
4. **Match Stitch designs pixel-for-pixel** (spacing, color, typography)
   before adding any unrequested polish or layout changes.
5. **All admin routes** live under a dark-theme layout group; all
   customer-portal routes are auth-protected and share `AccountSidebar`.
6. Prices are always shown **with the 21% IVA breakdown**, not just a final
   total — this is a Spanish legal display requirement, not a style choice.

## 7. Explicitly out of scope for this phase

- Real payment gateway integration (Phase 1 backend work, not frontend)
- Real VeriFactu/AEAT invoice submission
- Odoo POS SaaS (Phase 2)
- AI Product Advisor / LangChain microservice (Phase 4, explicitly excluded
  from Phase 1 per client decision)
- Learning Academy, advanced analytics (Phase 4)

## 8. Reference documents

- Full proposal: `NovaDevLogix_TPV_Proposal_v2.docx`
- Stitch design prompts: `TPV_Stitch_AI_Prompts.md`
- Antigravity build prompt sequence: `TPV_Antigravity_Prompts.md`
