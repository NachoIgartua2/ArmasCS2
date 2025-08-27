import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import type { RootState } from "../app/store";
import { agregarArma, editarArma, eliminarArma, setArmas } from "./armaSlice";
import type { Arma, EstadoArma } from "./armaSlice";

const estados: EstadoArma[] = [
  'Recién fabricado',
  'Casi nuevo',
  'Algo desgastado',
  'Bastante desgastado',
  'Deplorable',
];

function ArmaInventario() {
  const armas = useAppSelector((state: RootState) => state.arma.armas);
  const dispatch = useAppDispatch();
  const [form, setForm] = useState<Omit<Arma, "id">>({ nombre: "", descripcion: "", estado: "Recién fabricado" });
  const [editId, setEditId] = useState<string | null>(null);

  // Persistencia temporal en localStorage
  useEffect(() => {
    const data = localStorage.getItem("armas");
    if (data) {
      dispatch(setArmas(JSON.parse(data)));
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("armas", JSON.stringify(armas));
  }, [armas]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      dispatch(editarArma({ ...form, id: editId }));
      setEditId(null);
    } else {
      dispatch(agregarArma(form));
    }
    setForm({ nombre: "", descripcion: "", estado: "Recién fabricado" });
  };

  const handleEdit = (arma: Arma) => {
    setForm({ nombre: arma.nombre, descripcion: arma.descripcion, estado: arma.estado });
    setEditId(arma.id);
  };

  return (
    <div className="container py-5">
  <h1 className="text-center mb-5 display-4 fw-bold">Inventario de Armas</h1>
      <div className="row justify-content-center g-4">
        <div className="col-12 col-lg-5">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <form onSubmit={handleSubmit} autoComplete="off">
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    className="form-control"
                    placeholder="Nombre"
                    value={form.nombre}
                    onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Descripción</label>
                  <input
                    className="form-control"
                    placeholder="Descripción"
                    value={form.descripcion}
                    onChange={e => setForm(f => ({ ...f, descripcion: e.target.value }))}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label">Estado</label>
                  <select
                    className="form-select"
                    value={form.estado}
                    onChange={e => setForm(f => ({ ...f, estado: e.target.value as EstadoArma }))}
                  >
                    {estados.map(e => (
                      <option key={e} value={e}>{e}</option>
                    ))}
                  </select>
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary w-100">
                    {editId ? "Confirmar" : "Agregar"}
                  </button>
                  {editId && (
                    <button
                      type="button"
                      className="btn btn-secondary w-100"
                      onClick={() => {
                        setEditId(null);
                        setForm({ nombre: "", descripcion: "", estado: "Recién fabricado" });
                      }}
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-7">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column">
              <ul className="list-group flex-grow-1 mt-2">
                {armas.length === 0 && (
                  <li className="list-group-item text-center text-muted">No hay armas en el inventario.</li>
                )}
                {armas.map((arma: Arma) => (
                  <li key={arma.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <b>{arma.nombre}</b> <span className="text-muted">- {arma.descripcion}</span>
                      <span className="badge bg-info ms-2">{arma.estado}</span>
                    </div>
                    <div className="btn-group btn-group-sm" role="group">
                      <button className="btn btn-outline-primary" onClick={() => handleEdit(arma)}>
                        Editar
                      </button>
                      <button className="btn btn-outline-danger" onClick={() => dispatch(eliminarArma(arma.id))}>
                        Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArmaInventario;