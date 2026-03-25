import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'Parque Itapê Supermercado | Itapetininga, SP',
  description: 'Encontre o Parque Itapê, seu supermercado local em Itapetininga, SP. Endereço completo, informações e avaliações de clientes.',
  keywords: ["supermercado, Parque Itapê, Itapetininga, compras, mercado, endereço, avaliações, código plus, rota"],
  openGraph: {
    "title": "Parque Itapê Supermercado",
    "description": "Seu supermercado local em Itapetininga, SP, com tudo o que você precisa para suas compras diárias.",
    "url": "https://www.parqueitape.com.br",
    "siteName": "Parque Itapê",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/client-shopping-local-retailer_23-2149349421.jpg",
        "alt": "Fachada do supermercado Parque Itapê"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Parque Itapê Supermercado | Itapetininga, SP",
    "description": "Encontre o Parque Itapê, seu supermercado local em Itapetininga, SP. Endereço, informações e avaliações de clientes.",
    "images": [
      "http://img.b2bpic.net/free-photo/client-shopping-local-retailer_23-2149349421.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
