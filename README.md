This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Pedidos por WhatsApp

Configura `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.local` con el número comercial en formato internacional, solo dígitos (por ejemplo, `573001234567`). Sin esta variable, los enlaces de pedido permanecen deshabilitados. Para producción, configura la misma variable en tu plataforma de despliegue y vuelve a compilar el sitio: Next.js incorpora las variables `NEXT_PUBLIC_` durante la compilación. Reinicia el servidor de desarrollo después de cambiarla.

El número es público: aparece en el enlace de WhatsApp y no debe tratarse como un secreto.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Compra y tarifas de envío

El precio del libro está en `app/content.ts` y las tarifas provisionales por ciudad en `app/shipping.ts`, en pesos colombianos. Cambiar esos valores requiere desplegar de nuevo. Las tarifas solo aplican a zonas urbanas; otros destinos se consultan por WhatsApp. Se cobra una tarifa por pedido, independientemente de la cantidad.

El carrito y los datos de entrega se conservan temporalmente en el almacenamiento de sesión del navegador, no en un servidor. El QR está en `public/qr.jpg`: antes de publicar, comprobar que se escanea y que corresponde al destinatario correcto. El QR no confirma el pago; Larea debe revisar sus movimientos de Nequi. El cliente debe enviar el mensaje de WhatsApp y adjuntar el comprobante manualmente.
