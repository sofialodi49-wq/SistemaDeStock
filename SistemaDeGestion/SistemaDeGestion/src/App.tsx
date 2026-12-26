import { useState } from 'react';

export const StockView = () => {
  const [openForm, setOpenForm] = useState(true);
  const [openCatalog, setOpenCatalog] = useState(true);

  return (
    <div className="container py-4 py-md-5" style={{ maxWidth: '1080px' }}>
      {/* Encabezado */}
      <header className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-3 border-bottom">
        <div>
          <h1 className="h2 fw-bold mb-1">Gestión de Stock</h1>
          <p className="text-secondary mb-0">
            Altas, bajas, modificaciones y filtros de inventario
          </p>
        </div>
        <span className="badge text-bg-dark fs-6 px-3 py-2 align-self-start align-self-md-center">
          0 productos
        </span>
      </header>

      <div className="accordion d-flex flex-column gap-3" id="stockAccordion">
        {/* 1. Sección superior: Formulario de registro / actualización */}
        <section className="accordion-item border-0 shadow-sm rounded-4 overflow-hidden">
          <h2 className="accordion-header" id="headingForm">
            <button
              className={`accordion-button fw-semibold py-3 px-4 ${openForm ? '' : 'collapsed'}`}
              type="button"
              aria-expanded={openForm}
              aria-controls="collapseForm"
              onClick={() => setOpenForm((prev) => !prev)}
            >
              <span className="me-3">Registro de producto</span>
              <span className="badge rounded-pill text-bg-light border text-secondary fw-normal">
                Modo creación
              </span>
            </button>
          </h2>
          <div
            id="collapseForm"
            className={`accordion-collapse collapse ${openForm ? 'show' : ''}`}
            aria-labelledby="headingForm"
          >
            <div className="accordion-body p-4 border-top">
              <form className="row g-2 align-items-end">
                <div className="col-4 col-sm-2">
                  <label htmlFor="product-id" className="form-label form-label-sm fw-medium mb-1">
                    ID
                  </label>
                  <input
                    type="text"
                    id="product-id"
                    name="id"
                    className="form-control form-control-sm bg-light"
                    placeholder="Auto"
                  />
                </div>

                <div className="col-8 col-sm-6">
                  <label htmlFor="product-name" className="form-label form-label-sm fw-medium mb-1">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="product-name"
                    name="nombre"
                    className="form-control form-control-sm"
                    placeholder="Nombre del producto"
                    required
                  />
                </div>

                <div className="col-12 col-sm-4">
                  <label htmlFor="product-category" className="form-label form-label-sm fw-medium mb-1">
                    Categoría
                  </label>
                  <select
                    id="product-category"
                    name="categoria"
                    className="form-select form-select-sm"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Categoría...
                    </option>
                    <option value="categoria-1">Categoría 1</option>
                    <option value="categoria-2">Categoría 2</option>
                    <option value="categoria-3">Categoría 3</option>
                  </select>
                </div>

                <div className="col-6 col-sm-3">
                  <label htmlFor="product-price" className="form-label form-label-sm fw-medium mb-1">
                    Precio
                  </label>
                  <div className="input-group input-group-sm">
                    <span className="input-group-text">$</span>
                    <input
                      type="number"
                      id="product-price"
                      name="precio"
                      className="form-control form-control-sm"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      required
                    />
                  </div>
                </div>

                <div className="col-6 col-sm-2">
                  <label htmlFor="product-stock" className="form-label form-label-sm fw-medium mb-1">
                    Stock
                  </label>
                  <input
                    type="number"
                    id="product-stock"
                    name="stock"
                    className="form-control form-control-sm"
                    min="0"
                    placeholder="0"
                    required
                  />
                </div>

                <div className="col-12 col-sm-7 d-flex flex-wrap justify-content-sm-end gap-2 pt-1">
                  <button type="submit" className="btn btn-success btn-sm px-3">
                    Agregar
                  </button>
                  <button type="button" className="btn btn-warning btn-sm px-3">
                    Guardar cambios
                  </button>
                  <button type="reset" className="btn btn-outline-secondary btn-sm">
                    Limpiar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* 2. Sección inferior: Búsqueda, filtros y tabla */}
        <section className="accordion-item border-0 shadow-sm rounded-4 overflow-hidden">
          <h2 className="accordion-header" id="headingCatalog">
            <button
              className={`accordion-button fw-semibold py-3 px-4 ${openCatalog ? '' : 'collapsed'}`}
              type="button"
              aria-expanded={openCatalog}
              aria-controls="collapseCatalog"
              onClick={() => setOpenCatalog((prev) => !prev)}
            >
              <span className="me-3">Búsqueda y productos</span>
              <small className="text-secondary fw-normal">Filtros + tabla</small>
            </button>
          </h2>
          <div
            id="collapseCatalog"
            className={`accordion-collapse collapse ${openCatalog ? 'show' : ''}`}
            aria-labelledby="headingCatalog"
          >
            <div className="accordion-body p-0 border-top">
              {/* Barra de búsqueda y filtros compacta */}
              <div className="p-3 px-md-4 border-bottom bg-light-subtle">
                <div className="row g-2 align-items-end">
                  <div className="col-6 col-md-3">
                    <label htmlFor="search-id" className="form-label form-label-sm fw-medium mb-1">
                      ID
                    </label>
                    <div className="input-group input-group-sm">
                      <input
                        type="text"
                        id="search-id"
                        className="form-control form-control-sm"
                        placeholder="101"
                      />
                      <button type="button" className="btn btn-primary">
                        Buscar
                      </button>
                    </div>
                  </div>

                  <div className="col-6 col-md-4">
                    <label htmlFor="search-name" className="form-label form-label-sm fw-medium mb-1">
                      Nombre
                    </label>
                    <div className="input-group input-group-sm">
                      <input
                        type="text"
                        id="search-name"
                        className="form-control form-control-sm"
                        placeholder="Ej: Cartera..."
                      />
                      <button type="button" className="btn btn-primary">
                        Buscar
                      </button>
                    </div>
                  </div>

                  <div className="col-8 col-md-3">
                    <label htmlFor="search-category" className="form-label form-label-sm fw-medium mb-1">
                      Categoría
                    </label>
                    <div className="input-group input-group-sm">
                      <select
                        id="search-category"
                        className="form-select form-select-sm"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Categoría...
                        </option>
                        <option value="categoria-1">Categoría 1</option>
                        <option value="categoria-2">Categoría 2</option>
                        <option value="categoria-3">Categoría 3</option>
                      </select>
                      <button type="button" className="btn btn-outline-primary">
                        Filtrar
                      </button>
                    </div>
                  </div>

                  <div className="col-4 col-md-2 d-grid">
                    <button type="button" className="btn btn-outline-secondary btn-sm">
                      Ver todos
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabla de resultados compacta */}
              <div className="table-responsive">
                <table className="table table-sm table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4 py-2">ID</th>
                      <th className="py-2">Nombre</th>
                      <th className="py-2">Categoría</th>
                      <th className="text-end py-2">Precio</th>
                      <th className="text-center py-2">Stock</th>
                      <th className="text-end pe-4 py-2">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Ejemplo de fila estática (reemplazar por .map()) */}
                    <tr>
                      <td className="ps-4 fw-semibold text-secondary">#1</td>
                      <td className="fw-medium">Producto de ejemplo</td>
                      <td>
                        <span className="badge rounded-pill text-bg-light border">
                          Categoría 1
                        </span>
                      </td>
                      <td className="text-end font-monospace">$15000.00</td>
                      <td className="text-center">
                        <span className="badge text-bg-success-subtle text-success border border-success-subtle">
                          10 un.
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <div className="btn-group btn-group-sm" role="group">
                          <button type="button" className="btn btn-outline-primary">
                            Editar
                          </button>
                          <button type="button" className="btn btn-outline-danger">
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
