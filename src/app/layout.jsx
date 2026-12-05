import "./globals.css";

export const metadata = {
  title: "Partículas — Un viaje a los componentes de la materia",
  description:
    "Página de divulgación científica para entender los quarks, los leptones, el electrón, el neutrino, las fuerzas fundamentales y el Modelo Estándar de la física de partículas.",
  keywords: [
    "física de partículas",
    "Modelo Estándar",
    "quarks",
    "leptones",
    "electrón",
    "neutrino",
    "bosón de Higgs",
    "divulgación científica",
  ],
  openGraph: {
    title: "Partículas — Un viaje a los componentes de la materia",
    description:
      "Descubre de qué está hecho todo: quarks, leptones, fuerzas fundamentales y el Modelo Estándar explicados para todo público.",
    locale: "es_ES",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#080d1c",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
