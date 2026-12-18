# Localização do escritório

## Endereço

**Fonteles & Melo Advogados Associados**
BS Design Corporate Towers — Torre Sul, 10º andar, Sala 1006
Avenida Desembargador Moreira, 1300 — Aldeota
Fortaleza – CE — CEP 60170-002 — Brasil

> A sala aparece como **1006** na home e na apresentação 2026, mas como **1002** nas cinco páginas de área de atuação. Ver [PENDENCIAS.md](PENDENCIAS.md).

## Coordenadas

| Campo | Valor |
|---|---|
| Latitude | **-3.7375352** |
| Longitude | **-38.4993738** |
| Fonte | OpenStreetMap / Nominatim — ponto "BS Design", Av. Des. Moreira 1300 |
| Precisão | o edifício (não a torre/sala) |

> O OpenStreetMap registra o CEP **60191-156** para o edifício; o site e a apresentação usam **60170-002**. Confirmar com os Correios/condomínio qual usar.

## Mapa no site atual

O site usa um iframe do Google Maps buscando pelo nome do prédio:

```html
<iframe src="https://maps.google.com/maps?q=Bs%20design%20corporate%20Towers&t=m&z=17&output=embed&iwloc=near"></iframe>
```

Para o novo site, sugestão de iframe fixado pelo endereço (mais estável que o nome):

```html
<iframe
  title="Mapa — Fonteles & Melo Advogados"
  src="https://maps.google.com/maps?q=-3.7375352,-38.4993738&z=17&output=embed"
  loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```

Links diretos:
- Google Maps: https://www.google.com/maps/search/?api=1&query=-3.7375352,-38.4993738
- Waze: https://waze.com/ul?ll=-3.7375352,-38.4993738&navigate=yes
- OpenStreetMap: https://www.openstreetmap.org/?mlat=-3.7375352&mlon=-38.4993738#map=18/-3.7375352/-38.4993738

## Dados estruturados (proposta — schema.org `LegalService`)

```json
{
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "Fonteles & Melo Advogados Associados",
  "url": "https://fontelesemeloadv.com.br/",
  "telephone": "+55-85-3022-2191",
  "email": "contato@fontelesemeloadv.com.br",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. Desembargador Moreira, 1300 – BS Design Corporate Towers, Torre Sul, Sala 1006",
    "addressLocality": "Fortaleza",
    "addressRegion": "CE",
    "postalCode": "60170-002",
    "addressCountry": "BR"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": -3.7375352, "longitude": -38.4993738 },
  "sameAs": [
    "https://www.instagram.com/fontelesemelo/",
    "https://www.linkedin.com/company/fontelesemelo/"
  ]
}
```

Os mesmos dados, em formato para o código, estão em [`dados/escritorio.json`](dados/escritorio.json).
