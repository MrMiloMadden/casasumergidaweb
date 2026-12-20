# Investigación de pagos — La Casa Sumergida

**Fecha:** 10 de diciembre de 2026  
**Estado:** pendiente de hablar con Larea; todavía no hay una solución de pago definitiva.

## Objetivo

Permitir que una persona compre uno o varios ejemplares, pague el valor correcto y proporcione sus datos de entrega sin un proceso confuso. Es prioritario que el dinero llegue a la cuenta de Larea; ella acepta estudiar una opción en la que el abono tarde hasta el día siguiente, si Nequi confirma esa condición.

## Flujo implementado para pruebas

- El libro cuesta provisionalmente **$160.000 COP por ejemplar**. El carrito permite varias unidades y cobra un único envío por pedido.
- Las tarifas urbanas provisionales se configuran en `app/shipping.ts`: Bogotá $15.000; Medellín, Cali, Bucaramanga y Pereira $25.000; Barranquilla, Cartagena y Cúcuta $28.000. Otros destinos y zonas rurales se consultan por WhatsApp. Son valores estimados, no cotizaciones garantizadas.
- El cliente llena nombre, teléfono, ciudad y dirección. La página calcula el total y muestra el QR suministrado por Larea.
- Después de pagar, el cliente debe regresar a la página, abrir WhatsApp con el pedido prellenado, enviar el mensaje y adjuntar el comprobante. Larea verifica el ingreso en Nequi.
- Los datos se conservan temporalmente en la sesión del navegador; **no se guardan en una base de datos**. Si el cliente paga y no envía el WhatsApp, Larea puede recibir el dinero sin conocer los datos del pedido.
- Se comprobó que el QR actual **no completa automáticamente el monto ni los datos del cliente dentro de Nequi**. El cliente debe introducir el monto. Además, el proceso de volver y enviar comprobante se considera demasiado largo y confuso.
- Antes de publicar, verificar que el QR escanee correctamente, corresponda a la cuenta de Larea y que el número comercial de WhatsApp esté configurado.

## Alternativas investigadas

### 1. Conservar el QR actual

Se puede facilitar el proceso mostrando el total claramente y ofreciendo copiarlo. El pago seguiría siendo directo y Larea lo comprobaría en sus movimientos. Sin embargo, el comprador debe introducir el monto y el QR por sí solo no envía la dirección ni confirma automáticamente el pedido a la página. Copiar el valor es una idea propuesta, **no una funcionalidad confirmada como implementada**.

### 2. Pasarela de pagos

Una pasarela como Wompi puede recibir el total calculado y ofrecer Nequi como medio de pago. Puede notificar el resultado a la página. Hay que revisar vinculación, comisiones, cuenta de abono y tiempos; no se debe asumir que el dinero llega igual que con una transferencia directa. Para conservar los datos del comprador sin depender de WhatsApp también haría falta almacenamiento.

- [Wompi: integración de checkout y notificaciones](https://docs.wompi.co/docs/colombia/widget-checkout-web/)
- [Wompi: proceso de pago con Nequi](https://wompi.com/assets/downloadble/shopify_meetup/app.pdf#page=17)

### 3. API de Nequi con notificación push

La web iniciaría el cobro con el monto del pedido; el cliente recibiría una notificación en Nequi y aprobaría o rechazaría el pago. Nequi describe consulta de estado y notificaciones automáticas para comercios habilitados. El comprador no tendría que escribir el monto ni enviar un comprobante para confirmar el pago.

La página debería guardar el pedido antes del cobro y asociarlo con el resultado de la transacción. Larea necesitaría acceso privado a los pedidos para ver nombre, teléfono, dirección y estado. Una base como Supabase y un panel sencillo son opciones posibles, **no decisiones definitivas**. El sistema tendría que proteger los datos personales y verificar la autenticidad de las notificaciones.

Nequi indica que la API push está disponible para comercios B2B habilitados y solo para clientes Nequi. Su documentación menciona abono a una cuenta Nequi o Bancolombia al día siguiente, pero hay que confirmar vigencia, elegibilidad, tarifas y condiciones específicas de Larea. **Pago aprobado y dinero abonado no son necesariamente el mismo estado.**

- [Nequi: pagos con notificación push](https://www.nequi.com.co/negocios/pago-en-linea)
- [Nequi Conecta: documentación de la API](https://docs.conecta.nequi.com.co/?api=unregisteredPayments)
- [Nequi: cómo integrarse y certificarse](https://www.nequi.com.co/negocios/como-te-integras)

### 4. API de QR dinámico de Nequi

Nequi también publica una API para generar un QR indicando el monto y los detalles del cobro. Es otra posibilidad por evaluar; no está confirmado que cumpla los requisitos de Larea, cómo se abonan los fondos o qué datos del pedido estarán disponibles. La API requiere habilitación y certificación.

- [Nequi: pagos con QR](https://www.nequi.com.co/negocios/api-qr)
- [Nequi: proceso de integración](https://www.nequi.com.co/negocios/como-te-integras)

## Cómo se habilitaría la API push

1. En la [página de pagos con notificación push](https://www.nequi.com.co/negocios/pago-en-linea), solicitar registro o contacto comercial y confirmar las condiciones para Larea.
2. Si Nequi acepta la vinculación, solicitar credenciales para el ambiente de pruebas y revisar la documentación técnica.
3. Desarrollar y probar la integración. Nequi solicita evidencias de casos como pago aprobado, rechazado, vencido y reverso, además del recorrido del usuario.
4. Enviar las evidencias para certificación conforme a la guía oficial. Nequi indica hasta cuatro días hábiles para la respuesta de certificación; esto no necesariamente incluye vinculación ni desarrollo.
5. Con la aprobación y las credenciales de producción, configurar el entorno real y hacer las comprobaciones correspondientes.

## Preguntas pendientes

**Para hablar con Larea:**

- ¿Está de acuerdo con recibir pagos mediante una integración si el abono no es inmediato y puede haber comisiones?
- ¿Le resulta cómodo consultar sus pedidos en una página privada? ¿Quién más necesita acceso?
- ¿Prefiere conservar temporalmente el QR actual mientras se investiga, aunque el comprador deba escribir el monto y enviar el WhatsApp?

**Para consultar con Nequi:**

- ¿Puede Larea vincularse como persona natural o necesita empresa y NIT? ¿Qué documentos y volumen de ventas se requieren?
- ¿Cuáles son las comisiones, otros cargos y condiciones vigentes para la API push o QR dinámico?
- ¿A qué cuenta se abona el dinero, en qué plazo y con qué requisitos?
- ¿Cómo se accede al ambiente de pruebas y cuánto tarda la vinculación y certificación?

No compartir claves o credenciales privadas en el código público ni en conversaciones. No implementar una nueva solución de pago hasta que Larea decida y Nequi confirme sus condiciones.
