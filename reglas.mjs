// Qué se busca en cada página oficial. Los montos, topes, días y fechas NO se escriben aquí: se leen de la página cada día.
// e: banco o convenio · t: tarjeta, como la elige la persona en la app · m: expresión que encuentra el monto por litro
// topes: mes y carga en pesos, lt en litros por carga, usos en veces por mes · como: qué hay que hacer, en nuestras palabras
const app='Pagando con la app Copec';
const copec=(ficha,e,l)=>({c:'Copec',u:'https://ww2.copec.cl/personas/promociones/'+ficha,e,l});
export const REGLAS=[
copec('automovil-club','Automóvil Club',[{t:'Socio conductor',m:/cupón de \$(\d+) de descuento por litro/i,topes:{mes:/por mes será de \$([\d.]+)/i},como:'Con el cupón de los miércoles en la app Copec'}]),
copec('banco-bci','Bci',[{t:'Crédito Bci',m:/\$(\d+) de descuento, equivalente a 7\s?% de cashback/i,topes:{carga:/Tope diario de \$([\d.]+)/i},como:'Actívalo antes en BciPlus+ y paga con la app Copec',dev:1}]),
copec('bice','BICE',[{t:'Crédito Limitless',m:/\$(\d+) de descuento por litro/i,como:app}]),
copec('caja-los-andes','Caja Los Andes',[{t:'Afiliado',m:/\$(\d+) de descuento por litro/i,como:'Con el código de la caja, en la app Copec'}]),
copec('coopeuch','Coopeuch',[{t:'Débito o prepago Dale',m:/\$(\d+) de descuento por litro[^.]*débito/i,topes:{mes:/Tope de descuento por rut es de \$([\d.]+)/i},como:app,dev:1,fondo:1},{t:'Crédito Coopeuch',m:/\$(\d+) de descuento por litro[^.]*Tarjetas de Crédito Coopeuch/i,topes:{mes:/Tope de descuento por rut es de \$([\d.]+)/i},como:app,dev:1,fondo:1}]),
copec('copec-pay','Copec Pay',[{t:'Cuenta digital',m:/\$(\d+) de descuento por litro/i,como:'Pagando con Copec Pay en la app Copec'}]),
copec('disfruta-de-un-gran-beneficio','Lider Bci',[{t:'Lider Bci',m:/Descuento de \$(\d+) por litro/i,topes:{usos:/L[ií]mite de (\w+) transacciones mensuales/i},como:app}]),
copec('itau','Itaú',[{t:'Crédito Legend',m:/\$(\d+) de descuento por litro/i,como:'Con el código que envía Itaú, en la app Copec'}]),
copec('jumbo-prime','Jumbo Prime',[{t:'Socio Prime',m:/\$(\d+) de descuento por litro/i,topes:{lt:/máximo de (\d+) litros/i},como:'Con el código de Jumbo Prime, en la app Copec'}]),
copec('mach','MACH',[{t:'Crédito machbank',m:/\$(\d+) de descuento por litro/i,como:app}]),
copec('rut-pay','BancoEstado',[{t:'Rutpay',m:/\$(\d+) de descuento por litro/i,como:'Escaneando el código con Rutpay'}]),
copec('santander-consumer','Santander Consumer',[{t:'Crédito automotriz',m:/\$(\d+) de descuento por litro/i,topes:{lt:/límite de (\d+) litros por carga/i},como:'Con el código que llega por correo, en la app Copec'}]),
copec('scotiabank','Scotiabank',[{t:'Crédito Gold o Platinum',m:/\$(\d+) de descuento por litro[^,;]*Gold y Platinum/i,como:app},{t:'Crédito Singular Signature, Infinite Air o Signature',m:/\$(\d+) de descuento por litro[^,;]*Singular by Scotiabank Signature/i,como:app}]),
copec('tarjeta-cencosud-scotiabank-mastercard','Cencosud Scotiabank',[{t:'Mastercard Clásica o Platinum',m:/Clásica y Platinum con \$(\d+)/i,como:app},{t:'Mastercard Black',m:/Black con \$(\d+)/i,como:app}]),
copec('tarjetas-banco-internacional','Banco Internacional',[{t:'Crédito Mastercard',m:/\$(\d+) de descuento por litro/i,como:app}]),
copec('tenpo','Tenpo',[{t:'Tenpo Mastercard',m:/Desde \$(\d+) de descuento por litro/i,topes:{carga:/tope de \$([\d.]+)/i,usos:/máximo (\d+) compras/i},como:app,dev:1,desde:1}]),
{c:'Shell',u:'https://www.bancofalabella.cl/descuentos/detalle/shell',e:'Banco Falabella',dias:/Todos los (lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bados?|domingos?)/i,l:[{t:'CMR',m:/Aprovecha \$(\d+) dcto\/litro/i,topes:{lt:/máx\. de (\d+) lt/i,usos:/Tope de (\d+) transacciones/i},como:'Pagando con la app Shell y su cupón'}],vig:/Descuento válido todos los [a-záéíóú]+ de (\w+) del (\d{4})/i},
{c:'Shell',u:'https://www.scotiabankchile.cl/singular-by-scotiabank/beneficios/shell',e:'Scotiabank',dias:/válida todos los ([a-záéíóú]+)/i,vig:/válida todos los [a-záéíóú]+ de (\w+) de (\d{4})/i,l:[
 ['Crédito Wealth, ScotiaSingular o Singular Infinite',/\$(\d+) de descuento por litro pagando con [^;$]*Wealth Management/i],['Crédito Singular Signature, Infinite Air o Signature',/\$(\d+) de descuento por litro pagando con [^;$]*Singular by Scotiabank Signature/i],['Crédito Mastercard Black o Visa Business',/\$(\d+) de descuento por litro pagando con [^;$]*Mastercard Black/i],['Débito, Gold o Platinum',/\$(\d+) de descuento por litro pagando con Tarjeta de Débito/i]].map(([t,m])=>({t,m,topes:{lt:/cargas de hasta (\d+) litros/i,usos:/Máximo (\d+) usos/i},como:'Pagando con la app Shell',fondo:1}))}];
// Fichas de Copec que existen pero no son un descuento por tarjeta: no se avisa por ellas
export const OTRAS=['cupon-semanal-domingos','cupon-sorpresa-exclusivo-app-copec','mitta-rent-a-car'];
// Aramco entrega sus alianzas ordenadas. Aquí solo va cómo se llama la tarjeta y los montos por categoría.
export const ARAMCO='https://www.aramcoestaciones.cl/alianzas-y-beneficios';
const SB={m:/\$(\d+) de descuento por litro si lo haces a través de la App/i,fis:/obtén \$(\d+) de descuento por litro, pagando con tu tarjeta de crédito sbpay física/i,como:'Pagando con la app Aramco Estaciones'};
export const NIVELES={Consorcio:[{e:'Banco Consorcio',t:'Crédito Consorcio',m:/obtén \$(\d+) de descuento/i,como:'Pagando con la app Aramco Estaciones'}],
Hites:[{t:'Crédito Hites Visa',m:/obtén \$(\d+)/i}],ABC:[{t:'Crédito ABC Visa',m:/obtén \$(\d+)/i}],Spin:[{t:'Crédito Spin Visa',m:/obtén \$(\d+)/i}],
Ripley:[{e:'Banco Ripley',t:'Ripley Plus',m:/\$(\d+) si eres categoría Plus/i},{e:'Banco Ripley',t:'Ripley Silver',m:/\$(\d+) si eres categoría Silver/i},{e:'Banco Ripley',t:'Ripley Gold',m:/\$(\d+) de descuento por litro si eres categoría Gold/i}],
// sbpay: con la tarjeta física el monto es menor (fis), y a los clientes Prime les vale más días (dias)
sbpay:[{t:'Crédito sbpay',...SB},{t:'Crédito sbpay Prime',...SB,dias:/prime[^.]*?beneficio a ([^.]+)\./i}],
Tenpo:[{t:'Tenpo Mastercard',m:/desde \$(\d+) hasta/i,como:'Solo si te llegó la misión en la app de Tenpo. Pagando con la app Aramco Estaciones',desde:1}]};
