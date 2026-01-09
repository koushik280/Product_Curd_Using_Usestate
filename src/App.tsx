import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import type { Product } from "./types/Product";
import type { FormData } from "./types/FormData";

function App() {
  // -----------------------------------
  // LOAD PRODUCTS FROM localStorage (ONCE)
  // -----------------------------------
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  // -----------------------------------
  // FORM STATE (SINGLE OBJECT)
  // -----------------------------------
  const [formData, setFormData] = useState<FormData>({
    name: "",
    description: "",
    price: "",
  });

  // -----------------------------------
  // EDITING STATE
  // -----------------------------------
  const [editingId, setEditingId] = useState<number | null>(null);

  // -----------------------------------
  // VALIDATION ERROR
  // -----------------------------------
  const [error, setError] = useState<string>("");

  // -----------------------------------
  // SAVE PRODUCTS (STATE + localStorage)
  // -----------------------------------
  const saveProducts = (items: Product[]) => {
    setProducts(items);
    localStorage.setItem("products", JSON.stringify(items));
  };

  // -----------------------------------
  // SEARCH STATE
  // -----------------------------------

  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // -----------------------------------
  // SORT STATE
  // -----------------------------------

  const [sortBy, setSortBy] = useState<"name" | "price" | "">("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // -----------------------------------
  // HANDLE INPUT CHANGE
  // -----------------------------------
  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // -----------------------------------
  // CREATE + UPDATE
  // -----------------------------------
  const handleSubmit = () => {
    const { name, description, price } = formData;

    // ---------- Validation ----------
    if (!name.trim()) {
      setError("Product name is required");
      return;
    }

    if (!description.trim()) {
      setError("Product description is required");
      return;
    }

    if (!price || Number(price) <= 0) {
      setError("Price must be greater than 0");
      return;
    }

    setError("");
    let newProducts: Product[] = [];
    if (editingId === null) {
      // CREATE
      const newProduct: Product = {
        id: Date.now(),
        name,
        description,
        price: Number(price),
      };

      newProducts = [...products, newProduct];
      // saveProducts(newProducts);
    } else {
      // UPDATE
      newProducts = products.map((product) =>
        product.id === editingId
          ? { ...product, name, description, price: Number(price) }
          : product
      );

      // saveProducts(newProducts);
      setEditingId(null);
    }
    saveProducts(newProducts);
    // RESET FORM
    setFormData({
      name: "",
      description: "",
      price: "",
    });
  };

  // -----------------------------------
  // START EDIT
  // -----------------------------------
  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
    });
  };

  // -----------------------------------
  // DELETE PRODUCT
  // -----------------------------------
  const deleteProduct = (id: number) => {
    const newProducts = products.filter((p) => p.id !== id);
    saveProducts(newProducts);
  };

  // -----------------------------------
  // DERIVED FORM VALIDITY
  // -----------------------------------

  const isFormValid =
    formData.name.trim() !== "" &&
    formData.description.trim() !== "" &&
    Number(formData.price) > 0;

  // -----------------------------------
  //FILTER PRODUCT
  // -----------------------------------

  const visibleProducts = [...products]
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesMin = minPrice === "" || product.price >= Number(minPrice);

      const matchesMax = maxPrice === "" || product.price <= Number(maxPrice);

      return matchesSearch && matchesMin && matchesMax;
    })
    .sort((a, b) => {
      if (!sortBy) return 0;

      if (sortBy === "name") {
        return sortOrder === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }

      if (sortBy === "price") {
        return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
      }

      return 0;
    });

  // -----------------------------------
  // UI
  // -----------------------------------
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Product CRUD</h1>

      <ProductForm
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isEditing={editingId !== null}
        error={error}
        isFormValid={isFormValid}
      />

      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by name"
          className="border p-2 flex-1"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <input
          type="number"
          placeholder="Min price"
          className="border p-2 w-32"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Max price"
          className="border p-2 w-32"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <div className="flex gap-4 mb-4">
        <select
          className="border p-2"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "name" | "price" | "")}
        >
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>

        <select
          className="border p-2"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      <ProductTable
        products={visibleProducts}
        onEdit={startEdit}
        onDelete={deleteProduct}
      />
    </div>
  );
}

export default App;
