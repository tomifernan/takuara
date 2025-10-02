import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Camiseta Running Pro",
    category: "Camisetas",
    price: "$29.99",
    image: "/athletic-running-shirt-red.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Rojo", "Negro", "Azul"],
  },
  {
    id: 2,
    name: "Pantalón Deportivo Elite",
    category: "Pantalones",
    price: "$49.99",
    image: "/athletic-sports-pants-black.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Gris"],
  },
  {
    id: 3,
    name: "Chaqueta Training",
    category: "Chaquetas",
    price: "$79.99",
    image: "/athletic-training-jacket-gray.jpg",
    sizes: ["M", "L", "XL"],
    colors: ["Gris", "Negro"],
  },
  {
    id: 4,
    name: "Shorts Performance",
    category: "Shorts",
    price: "$34.99",
    image: "/athletic-performance-shorts-blue.jpg",
    sizes: ["S", "M", "L"],
    colors: ["Azul", "Negro"],
  },
  {
    id: 5,
    name: "Sudadera Comfort",
    category: "Sudaderas",
    price: "$59.99",
    image: "/athletic-hoodie-sweatshirt-navy.jpg",
    sizes: ["M", "L", "XL"],
    colors: ["Azul", "Gris"],
  },
  {
    id: 6,
    name: "Leggings Flex",
    category: "Leggings",
    price: "$44.99",
    image: "/athletic-leggings-black-woman.jpg",
    sizes: ["S", "M", "L"],
    colors: ["Negro"],
  },
];

const categories = [...new Set(products.map((p) => p.category))];

export function Products({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedOptions, setSelectedOptions] = useState({});

  const handleOptionChange = (productId, field, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: value,
      },
    }));
  };

  const filteredProducts = products.filter(
    (p) => p.category === selectedCategory
  );

  return (
    <section id="productos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-4">
            Nuestros Productos
          </h2>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={cat === selectedCategory ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-accent font-semibold mb-1">
                  {product.category}
                </p>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-2xl font-bold text-primary mb-2">
                  {product.price}
                </p>
                <div className="mb-2">
                  <label className="block text-sm mb-1">Talle:</label>
                  <select
                    className="w-full border rounded px-2 py-1"
                    value={selectedOptions[product.id]?.size || ""}
                    onChange={(e) =>
                      handleOptionChange(product.id, "size", e.target.value)
                    }
                  >
                    <option value="">Selecciona un talle</option>
                    {product.sizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-2">
                  <label className="block text-sm mb-1">Color:</label>
                  <select
                    className="w-full border rounded px-2 py-1"
                    value={selectedOptions[product.id]?.color || ""}
                    onChange={(e) =>
                      handleOptionChange(product.id, "color", e.target.value)
                    }
                  >
                    <option value="">Selecciona un color</option>
                    {product.colors.map((color) => (
                      <option key={color} value={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() =>
                    onAddToCart({
                      ...product,
                      size: selectedOptions[product.id]?.size,
                      color: selectedOptions[product.id]?.color,
                    })
                  }
                  disabled={
                    !selectedOptions[product.id]?.size ||
                    !selectedOptions[product.id]?.color
                  }
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Agregar al Carrito
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
