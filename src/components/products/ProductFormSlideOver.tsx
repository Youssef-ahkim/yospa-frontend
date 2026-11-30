"use client";

import { useState } from "react";
import { SlideOver } from "@/components/ui/SlideOver";
import { FormField } from "@/components/ui/FormField";
import { Spinner } from "@/components/ui/Spinner";
import { useToast } from "@/context/ToastContext";
import { useLocale } from "@/i18n";
import { apiFetch, ApiError } from "@/lib/api";
import { Product } from "@/types";
import { Edit3, Plus } from "lucide-react";

interface ProductFormSlideOverProps {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  onSuccess: (savedProduct: Product, isEdit: boolean) => void;
}

export function ProductFormSlideOver({
  open,
  onClose,
  product,
  onSuccess,
}: ProductFormSlideOverProps) {
  const toast = useToast();
  const { t } = useLocale();
  const isEdit = Boolean(product);

  const [formData, setFormData] = useState({
    name: "",
    unit: "unit",
    price: "",
    stock_quantity: "0",
    low_stock_threshold: "5",
    description: "",
    is_active: true,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [prevProduct, setPrevProduct] = useState(product);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen || product !== prevProduct) {
    setPrevOpen(open);
    setPrevProduct(product);
    setFieldErrors({});
    if (product) {
      setFormData({
        name: product.name,
        unit: product.unit || "unit",
        price: String(product.price),
        stock_quantity: String(product.stock_quantity),
        low_stock_threshold: String(product.low_stock_threshold),
        description: product.description || "",
        is_active: product.is_active,
      });
    } else {
      setFormData({
        name: "",
        unit: "unit",
        price: "",
        stock_quantity: "0",
        low_stock_threshold: "5",
        description: "",
        is_active: true,
      });
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const errors: Record<string, string[]> = {};
    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      errors.name = [t("common.required")];
    } else if (trimmedName.length > 255) {
      errors.name = ["Name must not exceed 255 characters."];
    }

    if (formData.unit && formData.unit.trim().length > 30) {
      errors.unit = ["Unit must not exceed 30 characters."];
    }

    const priceNum = parseFloat(formData.price);
    if (isNaN(priceNum) || priceNum < 0) {
      errors.price = ["Price must be a number greater than or equal to 0."];
    }

    const stockNum = parseInt(formData.stock_quantity, 10);
    if (isNaN(stockNum) || stockNum < 0) {
      errors.stock_quantity = ["Stock quantity must be an integer greater than or equal to 0."];
    }

    const thresholdNum = parseInt(formData.low_stock_threshold, 10);
    if (isNaN(thresholdNum) || thresholdNum < 0) {
      errors.low_stock_threshold = ["Low stock threshold must be an integer greater than or equal to 0."];
    }

    if (formData.description && formData.description.length > 2000) {
      errors.description = ["Description must not exceed 2000 characters."];
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: trimmedName,
        unit: formData.unit.trim() || "unit",
        price: priceNum,
        stock_quantity: stockNum,
        low_stock_threshold: thresholdNum,
        description: formData.description.trim() || null,
        is_active: formData.is_active,
      };

      if (isEdit && product) {
        const res = await apiFetch<{ message: string; product: Product }>(
          `/products/${product.id}`,
          {
            method: "PUT",
            body: JSON.stringify(payload),
          }
        );
        toast.success(res.message || t("common.success"));
        onSuccess(res.product, true);
      } else {
        const res = await apiFetch<{ message: string; product: Product }>("/products", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success(res.message || t("common.success"));
        onSuccess(res.product, false);
      }
      onClose();
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 422) {
        const data = err.data as { errors?: Record<string, string[]>; message?: string };
        if (data?.errors) {
          setFieldErrors(data.errors);
        } else {
          toast.error(err.message || t("common.error"));
        }
      } else {
        toast.error(err instanceof Error ? err.message : t("common.error"));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 bg-white ${
      fieldErrors[field]
        ? "border-red-300 focus:ring-red-500 focus:border-red-500 bg-red-50"
        : "border-[#EAE4F2] focus:ring-[#7455A4] focus:border-[#7455A4] hover:border-[#C9B8E2] text-[#33283D]"
    }`;

  return (
    <SlideOver
      open={open}
      onClose={onClose}
      title={isEdit ? t("products.editProduct") : t("products.newProduct")}
      description={
        isEdit
          ? t("products.editSubtitle")
          : t("products.newSubtitle")
      }
      icon={
        isEdit ? (
          <Edit3 className="w-4 h-4 text-[#7455A4]" />
        ) : (
          <Plus className="w-4 h-4 text-[#7455A4]" />
        )
      }
      footer={
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="flex-1 py-2.5 px-4 border border-[#EAE4F2] rounded-xl text-sm font-medium text-[#33283D] bg-white hover:bg-[#FAF8FC] transition-colors cursor-pointer disabled:opacity-60"
          >
            {t("common.cancel")}
          </button>
          <button
            type="submit"
            form="product-form"
            disabled={isSubmitting}
            className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            {isSubmitting && <Spinner className="w-4 h-4" />}
            <span>{isSubmitting ? t("common.saving") : isEdit ? t("products.saveChanges") : t("products.createProduct")}</span>
          </button>
        </div>
      }
    >
      <form id="product-form" onSubmit={handleSubmit} className="space-y-5">
        <FormField label={t("products.productName")} required error={fieldErrors.name?.[0]}>
          <input
            type="text"
            required
            maxLength={255}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass("name")}
            placeholder={t("products.productPlaceholder")}
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label={t("products.unit")} error={fieldErrors.unit?.[0]}>
            <input
              type="text"
              maxLength={30}
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              className={inputClass("unit")}
              placeholder={t("products.unitPlaceholder")}
            />
          </FormField>

          <FormField label={`${t("products.price")} (MAD)`} required error={fieldErrors.price?.[0]}>
            <input
              type="number"
              required
              min={0}
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className={inputClass("price")}
              placeholder="0.00"
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label={t("products.stockQuantity")} required error={fieldErrors.stock_quantity?.[0]}>
            <input
              type="number"
              required
              min={0}
              step={1}
              value={formData.stock_quantity}
              onChange={(e) => setFormData({ ...formData, stock_quantity: e.target.value })}
              className={inputClass("stock_quantity")}
              placeholder="0"
            />
          </FormField>

          <FormField label={t("products.lowStockThreshold")} required error={fieldErrors.low_stock_threshold?.[0]}>
            <input
              type="number"
              required
              min={0}
              step={1}
              value={formData.low_stock_threshold}
              onChange={(e) => setFormData({ ...formData, low_stock_threshold: e.target.value })}
              className={inputClass("low_stock_threshold")}
              placeholder="5"
            />
          </FormField>
        </div>

        <FormField label={t("common.description")} error={fieldErrors.description?.[0]}>
          <textarea
            rows={3}
            maxLength={2000}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3.5 py-2.5 border border-[#EAE4F2] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7455A4] focus:border-[#7455A4] hover:border-[#C9B8E2] bg-white text-[#33283D] placeholder-[#7A6F86]/60 transition-colors resize-none"
            placeholder={t("products.descPlaceholder")}
          />
        </FormField>

        <div className="pt-2 border-t border-[#FAF8FC]">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="w-4 h-4 rounded-md border-[#C9B8E2] text-[#7455A4] focus:ring-[#7455A4]/20 cursor-pointer"
            />
            <div>
              <span className="text-sm font-semibold text-[#33283D] block">
                {t("products.activeProduct")}
              </span>
              <span className="text-xs text-[#7A6F86] block">
                {t("products.activeProductDesc")}
              </span>
            </div>
          </label>
        </div>
      </form>
    </SlideOver>
  );
}
