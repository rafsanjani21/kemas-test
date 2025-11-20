export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
};

const mockProducts: Product[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Produk Unggulan ${i + 1}`,
  price: Math.floor(Math.random() * 100) + 10,
  stock: Math.floor(Math.random() * 500),
  category: i % 2 === 0 ? "Elektronik" : "Peralatan Rumah",
}));

export async function fetchProducts(): Promise<Product[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockProducts);
    }, 500);
  });
}
