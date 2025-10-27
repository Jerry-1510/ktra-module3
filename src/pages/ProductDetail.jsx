import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import "bootstrap/dist/css/bootstrap.min.css";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.getProductById(id);
        setProduct(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="container mt-4">Đang tải...</div>;
  }

  if (!product) {
    return <div className="container mt-4">Không tìm thấy sản phẩm!</div>;
  }

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h2>Chi tiết sản phẩm</h2>
        </div>
        <div className="card-body">
          <h3 className="card-title">{product.title}</h3>
          <p className="card-text">
            <strong>Giá:</strong> {product.price}
          </p>
          <p className="card-text">
            <strong>Mô tả:</strong> {product.description}
          </p>
          <Link to="/" className="btn btn-primary">
            Trở lại
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
