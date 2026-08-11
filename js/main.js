console.log("Dự án Đặc Sản Tây Nguyên đã khởi động thành công!");

document.addEventListener("DOMContentLoaded", () => {
  fetch("data/products.json")
    .then((response) => response.json())
    .then((data) => {
      const productList = document.getElementById("product-list");
      data.forEach((product) => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.style.cursor = "pointer"; // Đổi con trỏ chuột thành hình bàn tay khi di chuột vào
        
        card.innerHTML = `
          <h3>${product.name}</h3>
          <p>Danh mục: ${product.category}</p>
          <p class="price">${product.price.toLocaleString("vi-VN")} VNĐ</p>
          <button style="padding: 6px 12px; background: #8b4513; color: white; border: none; border-radius: 4px; cursor: pointer;">Xem chi tiết</button>
        `;

        // Thêm sự kiện click khi bấm vào sản phẩm
        card.addEventListener("click", () => {
          alert(`Bạn đã chọn sản phẩm: ${product.name}\nGiá: ${product.price.toLocaleString("vi-VN")} VNĐ`);
        });

        productList.appendChild(card);
      });
    })
    .catch((error) => console.error("Lỗi tải dữ liệu sản phẩm:", error));
});