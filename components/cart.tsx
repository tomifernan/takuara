"use client";

import { Button } from "@/components/ui/button";
import { ShoppingCart, Send, Trash2 } from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: string;
  size?: string;
  color?: string;
};

type CartProps = {
  cart: Product[];
  onRemove: (id: number) => void;
};

function getTotal(cart: Product[]) {
  return cart
    .reduce((acc, p) => acc + Number(p.price.replace(/[^0-9.]/g, "")), 0)
    .toFixed(2);
}

export function Cart({ cart, onRemove }: CartProps) {
  const phoneNumber = "3364039865"; // Cambia por tu número de WhatsApp

  const handleSendWhatsApp = () => {
    if (cart.length === 0) return;
    const message = encodeURIComponent(
      `¡Hola! Quiero hacer el siguiente pedido:\n\n${cart
        .map(
          (p) =>
            `- ${p.name} (${p.price}) - Talle: ${p.size || "-"} - Color: ${
              p.color || "-"
            }`
        )
        .join("\n")}\n\nTotal: $${getTotal(cart)}\n\nGracias.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-2 right-2 left-2 sm:left-auto sm:right-4 bg-card border rounded-lg shadow-lg p-4 w-full max-w-xs sm:max-w-sm md:w-80 z-50">
      <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
        <ShoppingCart className="h-5 w-5" />
        Carrito
      </h3>
      {cart.length === 0 ? (
        <p className="text-muted-foreground">Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="mb-4">
            {cart.map((product, idx) => (
              <li key={idx} className="flex justify-between items-center py-1">
                <span>
                  {product.name}{" "}
                  <span className="font-semibold">{product.price}</span>
                  <span className="ml-2 text-xs text-muted-foreground">
                    Talle: {product.size || "-"} | Color: {product.color || "-"}
                  </span>
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onRemove(product.id)}
                  aria-label="Eliminar"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </li>
            ))}
          </ul>
          <div className="font-bold text-right mb-2">
            Total: ${getTotal(cart)}
          </div>
        </>
      )}
      <Button
        className="w-full bg-primary hover:bg-primary/90 flex items-center gap-2"
        onClick={handleSendWhatsApp}
        disabled={cart.length === 0}
      >
        <Send className="h-4 w-4" />
        Enviar pedido por WhatsApp
      </Button>
    </div>
  );
}
