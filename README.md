# Descuentos en bencina en Chile

Un programa lee cada mañana las páginas oficiales de Copec, Aramco, Banco Falabella y Scotiabank, y deja los datos en `descuentos.json`: cadena, tarjeta, día, monto por litro, topes, vigencia y el enlace de donde salió cada uno. La usa la app AutonomIA.

- **No es una lista oficial** ni tiene relación con esas empresas. Las condiciones que valen son las de cada enlace.
- **Solo guarda datos.** No copia textos, logos ni imágenes.
- **Nada se inventa.** Si una página cambia de forma, se contradice o el monto salta demasiado, ese descuento queda en `pausa` con el motivo y se abre un aviso en Issues.
- **No trae datos de personas.**

## Cómo se lee cada descuento

| Campo | Qué es |
|---|---|
| `c`, `e`, `t` | Cadena, banco o convenio, y tarjeta |
| `d` | Días de la semana, de 1 (lunes) a 7 (domingo) |
| `m` | Pesos por litro. Con `desde`, es el mínimo que anuncia |
| `mes`, `carga`, `lt`, `usos` | Topes: pesos al mes, pesos por carga, litros por carga y veces al mes |
| `dev` | Se devuelve después, no se rebaja en la bomba |
| `fondo` | Termina antes si se acaba el fondo de la promoción |
| `h` | Último día. Con `hs`, la página no lo dice y se cuenta solo hasta fin de mes |
| `u` | Página oficial |

`npm test` prueba el lector y `npm run lee` hace una lectura. `node lee.mjs --acepta` acepta un cambio grande de monto ya revisado.
