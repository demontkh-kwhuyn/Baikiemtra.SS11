let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ Kiện", inStock: true },
    { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
    { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XMM5", price: 350, category: "Phụ kiện", inStock: true },
];


const findProductById = (id) => {
    const product = products.find(p => p.id === id);
    if (product) {
        console.log("Chi tiết sản phẩm:", product);
    } else {
        console.log("Không tìm thấy sản phẩm");
    }
};


const checkPriceIntegrity = () => {
    const isValid = products.every(p => p.price > 0);
    console.log(isValid ? "Dữ liệu bảng giá hợp lệ" : "Phát hiện sản phẩm chưa cập nhật giá");
};

const getCatalogDisplay = () => {
    const catalogDisplay = products.map(p => {
        const status = p.inStock ? "Còn hàng" : "Hết hàng";
        return `${p.name} - Giá: $${p.price} | Trạng thái: ${status}`;
    });
    console.log("Danh mục hiển thị:", catalogDisplay);
    return catalogDisplay;
};


findProductById("P03");
checkPriceIntegrity();
getCatalogDisplay();
