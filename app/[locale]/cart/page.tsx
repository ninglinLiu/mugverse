import CartClient from "./CartClient";

export const metadata = {
  title: "カート - MugVerse",
  description: "ショッピングカート",
};

export default function CartPage({ params }: { params: { locale: string }}) {
  return <CartClient locale={params.locale} />;
}


