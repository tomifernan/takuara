"use client";
import { useState } from "react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Products } from "@/components/products";
import { About } from "@/components/about";
import { Hours } from "@/components/hours";
import { Location } from "@/components/location";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Cart } from "@/components/cart";

export default function Home() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx !== -1) {
        const newCart = [...prev];
        newCart.splice(idx, 1);
        return newCart;
      }
      return prev;
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Products onAddToCart={handleAddToCart} />
        <About />
        <Hours />
        <Location />
        <Contact />
      </main>
      <Cart cart={cart} onRemove={handleRemoveFromCart} />
      <Footer />
    </div>
  );
}
