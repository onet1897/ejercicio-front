import { useEffect, useState } from "react";
import api from "@/api/axios";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

import AddProductModal from "./AddProductModal";
import EditProductModal from "./EditProductModal";
import ConfirmDeleteModal from "@/components/ConfirmDeleteModal";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);

  async function fetchProducts() {
    const res = await api.get("/products");
    setProducts(res.data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <DashboardLayout>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Productos</h2>
        <Button onClick={() => setOpenAdd(true)}>Agregar Producto</Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>Descripción</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Imagen</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.id}</TableCell>
              <TableCell>{p.sku}</TableCell>
              <TableCell>{p.description}</TableCell>
              <TableCell>{p.category.toUpperCase()}</TableCell>
              <TableCell>{p.stock}</TableCell>
              <TableCell>
                {p.image && (
                  <img
                    src={`http://127.0.0.1:8000/storage/${p.image}`}
                    className="h-12 rounded"
                  />
                )}
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => setEditProduct(p)}
                    variant="outline"
                  >
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setDeleteProduct(p)}
                  >
                    Eliminar
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <AddProductModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        refresh={fetchProducts}
      />

      {editProduct && (
        <EditProductModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          refresh={fetchProducts}
        />
      )}

      <ConfirmDeleteModal
        open={!!deleteProduct}
        onClose={() => setDeleteProduct(null)}
        itemLabel={deleteProduct ? `${deleteProduct.description ?? ''} (ID: ${deleteProduct.id})` : ''}
        onConfirm={async () => {
          if (!deleteProduct) return;
          try {
            await api.delete(`/products/${deleteProduct.id}`);
            setDeleteProduct(null);
            fetchProducts();
          } catch (err) {
            console.error(err);
            alert('Error al eliminar el producto');
          }
        }}
      />
    </DashboardLayout>
  );
}