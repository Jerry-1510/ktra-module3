import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import DeleteConfirmModal from "../components/DeleteConfirmModal";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await api.getAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await api.deleteProduct(productToDelete.id);
      setShowDeleteModal(false);
      loadProducts();
      alert("Sản phẩm đã được xóa thành công!");
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Có lỗi xảy ra khi xóa sản phẩm!");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Danh sách sản phẩm</h2>
      <Link to="/products/add" className="btn btn-primary mb-3">
        Thêm mới
      </Link>
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>STT</th>
            <th>Tên sản phẩm</th>
            <th>Mô tả</th>
            <th>Giá</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={product.id}>
              <td>{index + 1}</td>
              <td>
                <Link to={`/products/${product.id}`}>{product.title}</Link>
              </td>
              <td>{product.description}</td>
              <td>{product.price}</td>
              <td>
                <Link
                  to={`/products/edit/${product.id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Sửa
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteClick(product)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Xác nhận xóa"
        itemName={productToDelete ? `sản phẩm "${productToDelete.title}"` : ''}
      />
    </div>
  );
};

export default ProductList;
