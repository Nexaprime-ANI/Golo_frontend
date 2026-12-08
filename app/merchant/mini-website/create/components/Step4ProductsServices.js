"use client";

import React, { useState, useRef } from "react";
import {
  Pencil,
  Trash2,
  UploadCloud,
  Package,
} from "lucide-react";
import { getTemplateBrandingDefaults } from "../../../templates/utils/templateBrandingDefaults";

/**
 * Helper to render real product image thumbnail reflecting what appears on the template
 */
function ProductThumbnail({ item, fallbackUrl }) {
  const src = item.imageUrl || fallbackUrl;
  if (src) {
    return (
      <img
        src={src}
        alt={item.name}
        className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0 shadow-2xs"
      />
    );
  }

  return (
    <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 shrink-0">
      <Package size={20} />
    </div>
  );
}

const HOME_SERVICE_CATEGORIES = [
  "Plumbing",
  "Repairs",
  "Electrical",
  "HVAC",
  "Waste",
  "Painting",
  "Cleaning",
];

/**
 * Step 4: Products / Services
 */
export default function Step4ProductsServices({
  formData,
  onChange,
  selectedTemplate = null,
  errors = {},
}) {
  const templateId = selectedTemplate?.id || "template1";
  const isTemplate2 = templateId === "template2";
  const isTemplate3 = templateId === "template3";
  const isTemplate4 = templateId === "template4";
  const isTemplate5 = templateId === "template5";
  const isTemplate6 = templateId === "template6";
  const products = formData.products || [];
  const defaultProducts = getTemplateBrandingDefaults(selectedTemplate?.id || "template1").products;
  const fileInputRef = useRef(null);

  // Form state for adding/editing a product
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [serviceCategory, setServiceCategory] = useState("Plumbing");
  const [itemTags, setItemTags] = useState("");
  const [description, setDescription] = useState("");
  const [packageDetail, setPackageDetail] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [formError, setFormError] = useState("");

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const objectUrl = URL.createObjectURL(file);
      setImageUrl(objectUrl);

      if (file.size <= 1.5 * 1024 * 1024 && typeof FileReader !== "undefined") {
        const reader = new FileReader();
        reader.onload = (evt) => {
          const dataUrl = evt.target?.result;
          if (dataUrl && typeof dataUrl === "string") {
            setImageUrl(dataUrl);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim()) {
      setFormError(
        isTemplate6
          ? "Please enter a bakery item or cake name."
          : isTemplate5
          ? "Please enter a dish or beverage name."
          : isTemplate3
          ? "Please enter a property title."
          : isTemplate2 || isTemplate4
          ? "Please enter a service name."
          : "Please enter a product name."
      );
      return;
    }
    if (!description.trim()) {
      setFormError("Please enter a short description.");
      return;
    }

    const parsedTags = itemTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (editingId) {
      // Update existing
      const updated = products.map((p) =>
        p.id === editingId
          ? {
              ...p,
              name: name.trim(),
              price: price.trim(),
              ...(isTemplate4 ? { category: serviceCategory } : {}),
              ...(isTemplate5 || isTemplate6
                ? { tags: parsedTags.length ? parsedTags : undefined }
                : {}),
              description: description.trim(),
              desc2: packageDetail.trim(),
              imageUrl: imageUrl || p.imageUrl,
              isDefault: false,
              isCustom: Boolean(imageFile || (imageUrl && imageUrl !== p.imageUrl)),
            }
          : p
      );
      onChange({ products: updated });
      resetForm();
    } else {
      // Add new product
      const fallbackUrl =
        defaultProducts[products.length % defaultProducts.length]?.imageUrl || null;
      const newProduct = {
        id: `prod-${Date.now()}`,
        name: name.trim(),
        price: price.trim(),
        ...(isTemplate4 ? { category: serviceCategory } : {}),
        ...(isTemplate5 || isTemplate6
          ? { tags: parsedTags.length ? parsedTags : undefined }
          : {}),
        description: description.trim(),
        desc2: packageDetail.trim(),
        imageUrl: imageUrl || fallbackUrl,
        isDefault: !imageUrl,
        isCustom: Boolean(imageUrl),
      };
      onChange({ products: [...products, newProduct] });
      resetForm();
    }
  };

  const handleStartEdit = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setPrice(product.price);
    setServiceCategory(product.category || "Plumbing");
    setItemTags(
      Array.isArray(product.tags)
        ? product.tags.join(", ")
        : typeof product.tags === "string"
        ? product.tags
        : ""
    );
    setDescription(product.description);
    setPackageDetail(product.desc2 || product.packageDetail || "");
    setImageFile(null);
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
    setServiceCategory("Plumbing");
    setItemTags("");
    setDescription("");
    setPackageDetail("");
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
            {isTemplate6
              ? "Products / Services Catalogue"
              : isTemplate5
              ? "Menu Items / Dishes & Drinks"
              : isTemplate3
              ? "Properties / Listings"
              : isTemplate2 || isTemplate4
              ? "Services / Packages"
              : "Products / Services"}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {isTemplate6
              ? "Add your products, services, or packages. First 3 appear featured on Home; all can be updated anytime from your Store Admin Panel."
              : isTemplate5
              ? "Add your beverages, pastries, and kitchen plates. First 3 appear under Menu Highlights on Home; all appear on the Menu page."
              : isTemplate4
              ? "Add your home repair and maintenance services with fixed rates. First 4 appear on Home; all filterable on the Services page."
              : isTemplate3
              ? "Add your real estate listings. First 4 appear under Featured Properties on Home; all appear on the Properties page."
              : isTemplate2
              ? "Add your photography sessions and packages. First 4 appear on Home; all appear on the Services page."
              : "Add what you sell. These appear on your website."}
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
            {isTemplate6
              ? `Added items (${products.length})`
              : isTemplate5
              ? `Added menu items (${products.length})`
              : isTemplate3
              ? `Added properties (${products.length})`
              : isTemplate2 || isTemplate4
              ? `Added services (${products.length})`
              : `Added products (${products.length})`}
          </p>
          {errors.products && (
            <p className="text-xs text-rose-500 font-medium">
              {errors.products}
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          {products.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-200/90 bg-white shadow-2xs hover:border-gray-300 transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0 pr-4">
                <ProductThumbnail
                  item={item}
                  fallbackUrl={defaultProducts[idx % defaultProducts.length]?.imageUrl}
                />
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
            {editingId
              ? isTemplate6
                ? "Edit Item / Service"
                : isTemplate5
                ? "Edit Menu Item"
                : isTemplate3
                ? "Edit Property Listing"
                : isTemplate2 || isTemplate4
                ? "Edit Service / Package"
                : "Edit Product / Service"
              : isTemplate6
              ? "Add a product or service item"
              : isTemplate5
              ? "Add a menu item"
              : isTemplate4
              ? "Add a home maintenance service"
              : isTemplate3
              ? "Add a property listing"
              : isTemplate2
              ? "Add a photography service or package"
              : "Add a product or service"}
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
                {isTemplate6
                  ? "Product / Service Name"
                  : isTemplate5
                  ? "Dish / Beverage Name"
                  : isTemplate3
                  ? "Property Title"
                  : isTemplate2 || isTemplate4
                  ? "Service / Package Name"
                  : "Product / Service Name"}{" "}
                <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  isTemplate6
                    ? "e.g. Silk Embroidered Kurta / Facial Package / Chocolate Cake"
                    : isTemplate5
                    ? "e.g. Hazelnut Cold Brew"
                    : isTemplate4
                    ? "e.g. AC Gas Refill & Tune-up"
                    : isTemplate3
                    ? "e.g. 3 BHK Sky Villa"
                    : isTemplate2
                    ? "e.g. Pre-Wedding Shoot"
                    : "e.g. Sketch Pad A4"
                }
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

          {isTemplate4 && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Service Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={serviceCategory}
                onChange={(e) => setServiceCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all cursor-pointer"
              >
                {HOME_SERVICE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          {(isTemplate5 || isTemplate6) && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {isTemplate6 ? "Highlights / Category Badges" : "Menu Badges / Dietary Tags"}{" "}
                <span className="text-gray-400 font-normal">(optional, comma-separated)</span>
              </label>
              <input
                type="text"
                maxLength={80}
                value={itemTags}
                onChange={(e) => setItemTags(e.target.value)}
                placeholder={
                  isTemplate6
                    ? "e.g. Best Seller, Featured, Custom"
                    : "e.g. Best Seller, Organic, Veg"
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
              />
            </div>
          )}

          {(isTemplate2 || isTemplate3 || isTemplate4 || isTemplate5 || isTemplate6) && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {isTemplate6
                  ? "Variant / Size / Custom Note"
                  : isTemplate5
                  ? "Serving Size / Dietary Note"
                  : isTemplate4
                  ? "Warranty / Doorstep Arrival Note"
                  : isTemplate3
                  ? "Specifications / Area & Highlights"
                  : "Package Inclusions / Deliverables"}{" "}
                <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <input
                type="text"
                maxLength={140}
                value={packageDetail}
                onChange={(e) => setPackageDetail(e.target.value)}
                placeholder={
                  isTemplate6
                    ? "e.g. Size S-XL / 60-min session / 500g pack · Custom options available"
                    : isTemplate5
                    ? "e.g. 250 ml · Oat or almond milk option available"
                    : isTemplate4
                    ? "e.g. 45-min arrival · 30-day workmanship warranty"
                    : isTemplate3
                    ? "e.g. 2,400 sq.ft · East Facing · RERA Approved"
                    : "e.g. Includes 80+ edited high-resolution photos delivered within 7 days"
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-50 transition-all"
              />
            </div>
          )}

          {/* Row 3: Product Image */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              {isTemplate6
                ? "Item / Product Photo"
                : isTemplate5
                ? "Dish / Beverage Photo"
                : isTemplate4
                ? "Service Image"
                : isTemplate3
                ? "Property Photo"
                : isTemplate2
                ? "Service / Portfolio Image"
                : "Product Image"}{" "}
              <span className="text-gray-400 font-normal">(optional)</span>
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
              {editingId
                ? isTemplate6
                  ? "Update Item"
                  : isTemplate5
                  ? "Update Menu Item"
                  : isTemplate3
                  ? "Update Property"
                  : isTemplate2 || isTemplate4
                  ? "Update Service"
                  : "Update Product"
                : isTemplate6
                ? "+ Add Item"
                : isTemplate5
                ? "+ Add Menu Item"
                : isTemplate3
                ? "+ Add Property"
                : isTemplate2 || isTemplate4
                ? "+ Add Service"
                : "+ Add Product"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

