import ProductCard from "./ProductCard";
import "./App.css";

function App() {

    const products = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
            title: "Nike Shoes",
            description: "Comfortable and stylish shoes for everyday use."
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
            title: "Smart Watch",
            description: "A modern smartwatch with amazing features."
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
            title: "Headphones",
            description: "Enjoy high-quality sound and music."
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500",
            title: "Camera",
            description: "Capture your beautiful moments."
        }
    ];

    return (
        <div className="container">

            <h1>Our Products</h1>
            <p className="subtitle">Explore our latest collection</p>

            <div className="product-container">

                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        image={product.image}
                        title={product.title}
                        description={product.description}
                    />
                ))}

            </div>

        </div>
    );
}

export default App;