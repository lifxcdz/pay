import type { Metadata } from "next"; import "./globals.css";
export const metadata: Metadata={title:"QRIS Pay | Checkout",description:"Pembayaran QRIS melalui provider API"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body>{children}</body></html>}