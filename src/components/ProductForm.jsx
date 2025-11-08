import React, { useState, useEffect } from "react";

const ProductForm = ({ initialData = {}, onSubmit, isUpdate = false }) => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    ...initialData,
  });

  
  useEffect(() => {
    setProduct({ name: "", description: "", price: "", ...initialData });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    
    if (!product.name || !product.price) {
      alert("Name and Price are required.");
      return;
    }

   
    onSubmit(product);

    if (!isUpdate) {
      setProduct({ name: "", description: "", price: "" });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h3>{isUpdate ? "Update Product" : "Create New Product"}</h3>

      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Price</label>
        <input
          type="number"
          step="0.01"
          id="price"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={product.description || ""}
          onChange={handleChange}
        ></textarea>
      </div>

      <div>
        <button
          type="submit"
          className={`btn ${isUpdate ? "btn-update" : "btn-create"}`}
        >
          {isUpdate ? "Save Changes" : "Create Product"}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;