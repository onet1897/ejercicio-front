import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import axios from "axios";
import api from "@/api/axios";
import InputError from "../components/ui/InputError";

export default function AddProductModal({ open, onClose, refresh }) {
    console.log('AddProductModal render, open=', open);
    const [error, setError] = useState(null);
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
        if (open) {
            setForm({
                sku: "",
                description: "",
                category: "",
                stock: "",
                production_date: "",
                expiration_date: "",
                image: null,
            });
            setFormErrors({});
            setError(null);
        }
    }, [open]);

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
        setError(null);
    }

    async function handleSubmit() {
        setLoading(true);
        setFormErrors({});
        setError(null);

        const data = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            // If it's a File (uploaded image), append it
            if (value instanceof File) {
                data.append(key, value);
                return;
            }
            // For other fields, only append non-empty values
            if (value !== null && value !== undefined && value !== "") {
                data.append(key, value);
            }
        });

        try {
            // Debug: log form and FormData entries
            console.log('Submitting product form:', form);
            for (const pair of data.entries()) {
                console.log('FormData entry:', pair[0], pair[1]);
            }

            // Do not set Content-Type manually; let browser set the correct boundary
            await api.post("/products", data);

            refresh();
            onClose();
        } catch (err) {
            if (axios.isAxiosError(err)) {
                if (err.response) {
                    if (err.response.status === 422 && err.response.data?.errors) {
                        setFormErrors(err.response.data.errors);
                    } else if (err.response.data?.message) {
                        setError(err.response.data.message);
                    } else {
                        setError(`Error del servidor: ${err.response.status}`);
                    }
                } else if (err.request) {
                    setError("No hubo respuesta del servidor.");
                } else {
                    setError(err.message);
                }
            } else {
                setError("Error desconocido");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Agregar Producto</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    <div>
                        <Input name="sku" placeholder="SKU" value={form.sku} onChange={handleChange} />
                        <InputError message={formErrors.sku ?? (form.sku === "" ? "SKU es requerido" : "")} />
                    </div>

                    <div>
                        <Input name="description" placeholder="Descripción" value={form.description} onChange={handleChange} />
                        <InputError message={formErrors.description ?? (form.description === "" ? "Descripción es requerida" : "")} />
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
                        <Input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} type="number" />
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
                                console.log('native file input change', e.target.files);
                                handleChange(e);
                            }}
                            className="h-8 w-full rounded-lg border border-input px-2.5 py-1 text-base"
                        />
                        <InputError message={formErrors.image} />
                    </div>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <Button onClick={handleSubmit} disabled={loading}>
                        {loading ? "Guardando..." : "Guardar"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}