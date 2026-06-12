import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  const [loading, setLoading] = useState(true);

  // Fetch Products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      const data = await response.json();

      setProducts(data);
      setFilteredProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // Get Categories
  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  // Search + Filter + Sort
  useEffect(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts([...result]);
  }, [search, category, sort, products]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-2xl font-bold">
        Loading Products...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <h1 className="text-3xl font-bold text-center">
          Product Explorer Dashboard
        </h1>
      </nav>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 justify-center p-6">
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded-lg w-72 bg-white"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded-lg bg-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded-lg bg-white"
        >
          <option value="">Sort By Price</option>
          <option value="low-high">Low → High</option>
          <option value="high-low">High → Low</option>
        </select>
      </div>

      {/* Product Count */}
      <h2 className="text-center text-lg font-semibold mb-4">
        Total Products: {filteredProducts.length}
      </h2>

      {/* Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="text-center text-2xl font-bold mt-10">
          No Products Found
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
          {filteredProducts.map(
            ({ id, image, title, category, price }) => (
              <div
                key={id}
                className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300"
              >
                <img
                  src={image}
                  alt={title}
                  className="h-52 w-full object-contain"
                />

                <h2 className="font-semibold mt-4 line-clamp-2 min-h-[50px]">
                  {title}
                </h2>

                <p className="text-gray-500 mt-2 capitalize">
                  {category}
                </p>

                <p className="text-green-600 font-bold text-lg mt-2">
                  ${price}
                </p>

                <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                  View Details
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default App;