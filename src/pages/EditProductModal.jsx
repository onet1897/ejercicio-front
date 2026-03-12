import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import axios from "axios";
import api from "@/api/axios";
import InputError from "../components/ui/InputError";
import { Select, SelectItem } from "@/components/ui/select";

export default function EditProductModal({ product, onClose, refresh }) {
    console.log('EditProductModal render, product=', product);
    const [formErrors, setFormErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        sku: "",
        description: "",
        category: "",
        stock: "",
        production_date: "",
        expiration_date: "",
        image: null,
    });

    useEffect(() => {
        if (product) {
            setForm({
                sku: product.sku ?? "",
                description: product.description ?? "",
                category: product.category ?? "",
                stock: product.stock ?? "",
                production_date: product.production_date ?? "",
                expiration_date: product.expiration_date ?? "",
                image: null,
            });
            setFormErrors({});
        }
    }, [product]);

    function handleChange(e) {
        const { name, value, files } = e.target;
        if (files) {
            console.log('handleChange - file selected for', name, files[0]);
        }
        setForm({
            ...form,
            [name]: files ? files[0] : value,
        });
        setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    async function handleUpdate() {
        setLoading(true);
        setFormErrors({});

        const data = new FormData();
        Object.entries(form).forEach(([k, v]) => {
            if (v instanceof File) {
                data.append(k, v);
                return;
            }
            if (v !== null && v !== undefined && v !== "") {
                data.append(k, v);
            }
        });

        try {
            // Debug: log form and FormData entries
            console.log('Submitting update form for id', product?.id, form);
            for (const pair of data.entries()) {
                console.log('FormData entry:', pair[0], pair[1]);
            }

            // Let browser set Content-Type including boundary
            await api.post(`/products/${product.id}?_method=PUT`, data);

            refresh();
            onClose();
        } catch (err) {
            if (axios.isAxiosError(err)) {
                if (err.response) {
                    if (err.response.status === 422 && err.response.data?.errors) {
                        setFormErrors(err.response.data.errors);
                    }
                }
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog open={!!product} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Editar Producto</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    <div>
                        <Input name="sku" value={form.sku} onChange={handleChange} />
                        <InputError message={formErrors.sku} />
                    </div>

                    <div>
                        <Input name="description" value={form.description} onChange={handleChange} />
                        <InputError message={formErrors.description} />
                    </div>

                    <div>
                        <Select
                            value={form.category}
                            onValueChange={(val) => {
                                setForm((f) => ({ ...f, category: val }));
                                setFormErrors((prev) => ({ ...prev, category: undefined }));
                            }}
                        >
                            <SelectItem value="vegetales">Vegetales</SelectItem>
                            <SelectItem value="hortalizas">Hortalizas</SelectItem>
                        </Select>
                        <InputError message={formErrors.category} />
                    </div>

                    <div>
                        <Input name="stock" value={form.stock} onChange={handleChange} type="number" />
                        <InputError message={formErrors.stock} />
                    </div>

                    <div>
                        <Input type="date" name="production_date" value={form.production_date} onChange={handleChange} />
                        <InputError message={formErrors.production_date} />
                    </div>

                    <div>
                        <Input type="date" name="expiration_date" value={form.expiration_date} onChange={handleChange} />
                        <InputError message={formErrors.expiration_date} />
                    </div>

                    <div>
                        <input
                            type="file"
                            name="image"
                            onChange={(e) => {
                                console.log('native file input change (edit)', e.target.files);
                                handleChange(e);
                            }}
                            className="h-8 w-full rounded-lg border border-input px-2.5 py-1 text-base"
                        />
                        <InputError message={formErrors.image} />
                    </div>

                    <Button onClick={handleUpdate} disabled={loading}>
                        {loading ? "Actualizando..." : "Actualizar"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}