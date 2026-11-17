"use client";

import React, { useState, useRef } from "react";
import {
  Pencil,
  Trash2,
  UploadCloud,
  X,
  Package,
  BookOpen,
  Palette,
  Coffee,
  ShoppingBag,
} from "lucide-react";

/**
 * Helper to render product icon preview based on iconType or uploaded image
 */
function ProductThumbnail({ item }) {
  if (item.imageUrl) {
    return (
      <img
        src={item.imageUrl}
        alt={item.name}
        className="w-11 h-11 rounded-xl object-cover border border-gray-200"
      />
    );
  }

  // Visual icons matching stationery items from screenshot
  if (item.iconType === "cup") {
    return (
      <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
        <Coffee size={20} className="stroke-[2.2]" />
      </div>
    );
  }
  if (item.iconType === "notebook") {
    return (
      <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
        <BookOpen size={20} className="stroke-[2.2]" />
      </div>
    );
  }
  if (item.iconType === "palette") {
    return (
      <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
        <Palette size={20} className="stroke-[2.2]" />
      </div>
    );
  }

  return (
    <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500">
      <Package size={20} />
    </div>
  );
}

/**
 * Step 4: Products / Services
 */
export default function Step4ProductsServices({
  formData,
  onChange,
  errors = {},
}) {
  const products = formData.products || [];
  const fileInputRef = useRef(null);

  // Form state for adding/editing a product
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [formError, setFormError] = useState("");

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim()) {
      setFormError("Please enter a product name.");
      return;
    }
    if (!description.trim()) {
      setFormError("Please enter a short description.");
      return;
    }

    if (editingId) {
      // Update existing
      const updated = products.map((p) =>
        p.id === editingId
          ? {
              ...p,
              name: name.trim(),
              price: price.trim(),
              description: description.trim(),
              imageUrl: imageUrl || p.imageUrl,
            }
          : p
      );
      onChange({ products: updated });
      resetForm();
    } else {
      // Add new product
      const newProduct = {
        id: `prod-${Date.now()}`,
        name: name.trim(),
        price: price.trim(),
        description: description.trim(),
        imageUrl: imageUrl,
        iconType: "package",
      };
      onChange({ products: [...products, newProduct] });
      resetForm();
    }
  };

  const handleStartEdit = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description);
    setImageUrl(product.imageUrl || "");
    setFormError("");
  };

  const handleDelete = (id) => {
    onChange({ products: products.filter((p) => p.id !== id) });
    if (editingId === id) resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setPrice("");
    setDescription("");
    setImageFile(null);
    setImageUrl("");
    setFormError("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Products / Services
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Add what you sell. These appear on your website.
          </p>
        </div>
        <span className="text-xs font-semibold text-rose-500 flex-shrink-0">
          * Required
        </span>
      </div>

      {/* Added Products List */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Added products ({products.length})
          </p>
          {errors.products && (
            <p className="text-xs text-rose-500 font-medium">
              {errors.products}
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-200/90 bg-white shadow-2xs hover:border-gray-300 transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0 pr-4">
                <ProductThumbnail item={item} />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-gray-900 truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-500 truncate mt-0.5 font-normal">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 flex-shrink-0">
                {item.price && (
                  <span className="text-sm font-bold text-gray-900">
                    {item.price.startsWith("₹") ? item.price : `₹${item.price}`}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleStartEdit(item)}
                  title="Edit product"
                  className="p-1.5 text-gray-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Pencil size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  title="Delete product"
                  className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}

          {products.length === 0 && (
            <div className="p-6 text-center rounded-2xl border border-dashed border-gray-200 text-gray-400 text-xs">
              No products added yet. Add at least one below.
            </div>
          )}
        </div>
      </div>

      {/* "Add a product or service" Box */}
      <div className="border border-gray-200/90 rounded-2xl p-5 bg-white space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">
            {editingId ? "Edit Product / Service" : "Add a product or service"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-gray-400 hover:text-gray-700 underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {formError && (
          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-medium">
            {formError}
          </div>
        )}

        <div className="space-y-4">
          {/* Row 1: Name and Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Product / Service Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sketch Pad A4"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Price (optional)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium text-sm">
                  ₹
                </span>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0"
                  className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Description */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Description <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              maxLength={120}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description (up to 120 characters)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
            />
            <div className="text-right text-[11px] text-gray-400 mt-1">
              {description.length} / 120 characters
            </div>
          </div>

          {/* Row 3: Product Image */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Product Image <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-5 px-4 rounded-2xl border-2 border-dashed border-gray-200 hover:border-emerald-500 bg-gray-50/40 hover:bg-emerald-50/20 text-center cursor-pointer transition-all flex flex-col items-center justify-center group"
            >
              {imageUrl ? (
                <div className="flex items-center gap-3">
                  <img
                    src={imageUrl}
                    alt="Product preview"
                    className="w-12 h-12 rounded-xl object-cover border border-gray-200"
                  />
                  <span className="text-xs font-bold text-emerald-700">
                    Image selected (click to change)
                  </span>
                </div>
              ) : (
                <>
                  <UploadCloud
                    size={22}
                    className="text-gray-400 group-hover:text-emerald-600 transition-colors mb-1.5"
                  />
                  <p className="text-xs font-bold text-[#15803d] group-hover:underline">
                    Click to upload <span className="text-gray-500 font-normal">or drag and drop</span>
                  </p>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="button"
              onClick={handleAddOrUpdate}
              className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#15803d] hover:bg-[#166534] active:scale-[0.99] shadow-xs transition-all cursor-pointer"
            >
              {editingId ? "Update Product" : "+ Add Product"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

