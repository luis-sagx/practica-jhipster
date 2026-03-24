package com.mycompany.myapp.service.criteria;

import com.mycompany.myapp.domain.enumeration.EstadoProducto;
import java.io.Serial;
import java.io.Serializable;
import java.util.Objects;
import java.util.Optional;
import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.*;

/**
 * Criteria class for the {@link com.mycompany.myapp.domain.Producto} entity. This class is used
 * in {@link com.mycompany.myapp.web.rest.ProductoResource} to receive all the possible filtering options from
 * the Http GET request parameters.
 * For example the following could be a valid request:
 * {@code /productos?id.greaterThan=5&attr1.contains=something&attr2.specified=false}
 * As Spring is unable to properly convert the types, unless specific {@link Filter} class are used, we need to use
 * fix type specific filters.
 */
@ParameterObject
@SuppressWarnings("common-java:DuplicatedBlocks")
public class ProductoCriteria implements Serializable, Criteria {

    /**
     * Class for filtering EstadoProducto
     */
    public static class EstadoProductoFilter extends Filter<EstadoProducto> {

        public EstadoProductoFilter() {}

        public EstadoProductoFilter(EstadoProductoFilter filter) {
            super(filter);
        }

        @Override
        public EstadoProductoFilter copy() {
            return new EstadoProductoFilter(this);
        }
    }

    @Serial
    private static final long serialVersionUID = 1L;

    private LongFilter id;

    private StringFilter nombre;

    private StringFilter descripcion;

    private BigDecimalFilter precio;

    private BigDecimalFilter precioOferta;

    private IntegerFilter stock;

    private IntegerFilter stockMinimo;

    private StringFilter sku;

    private EstadoProductoFilter estado;

    private LocalDateFilter fechaIngreso;

    private LongFilter categoriaId;

    private LongFilter proveedorId;

    private LongFilter etiquetaId;

    private Boolean distinct;

    public ProductoCriteria() {}

    public ProductoCriteria(ProductoCriteria other) {
        this.id = other.optionalId().map(LongFilter::copy).orElse(null);
        this.nombre = other.optionalNombre().map(StringFilter::copy).orElse(null);
        this.descripcion = other.optionalDescripcion().map(StringFilter::copy).orElse(null);
        this.precio = other.optionalPrecio().map(BigDecimalFilter::copy).orElse(null);
        this.precioOferta = other.optionalPrecioOferta().map(BigDecimalFilter::copy).orElse(null);
        this.stock = other.optionalStock().map(IntegerFilter::copy).orElse(null);
        this.stockMinimo = other.optionalStockMinimo().map(IntegerFilter::copy).orElse(null);
        this.sku = other.optionalSku().map(StringFilter::copy).orElse(null);
        this.estado = other.optionalEstado().map(EstadoProductoFilter::copy).orElse(null);
        this.fechaIngreso = other.optionalFechaIngreso().map(LocalDateFilter::copy).orElse(null);
        this.categoriaId = other.optionalCategoriaId().map(LongFilter::copy).orElse(null);
        this.proveedorId = other.optionalProveedorId().map(LongFilter::copy).orElse(null);
        this.etiquetaId = other.optionalEtiquetaId().map(LongFilter::copy).orElse(null);
        this.distinct = other.distinct;
    }

    @Override
    public ProductoCriteria copy() {
        return new ProductoCriteria(this);
    }

    public LongFilter getId() {
        return id;
    }

    public Optional<LongFilter> optionalId() {
        return Optional.ofNullable(id);
    }

    public LongFilter id() {
        if (id == null) {
            setId(new LongFilter());
        }
        return id;
    }

    public void setId(LongFilter id) {
        this.id = id;
    }

    public StringFilter getNombre() {
        return nombre;
    }

    public Optional<StringFilter> optionalNombre() {
        return Optional.ofNullable(nombre);
    }

    public StringFilter nombre() {
        if (nombre == null) {
            setNombre(new StringFilter());
        }
        return nombre;
    }

    public void setNombre(StringFilter nombre) {
        this.nombre = nombre;
    }

    public StringFilter getDescripcion() {
        return descripcion;
    }

    public Optional<StringFilter> optionalDescripcion() {
        return Optional.ofNullable(descripcion);
    }

    public StringFilter descripcion() {
        if (descripcion == null) {
            setDescripcion(new StringFilter());
        }
        return descripcion;
    }

    public void setDescripcion(StringFilter descripcion) {
        this.descripcion = descripcion;
    }

    public BigDecimalFilter getPrecio() {
        return precio;
    }

    public Optional<BigDecimalFilter> optionalPrecio() {
        return Optional.ofNullable(precio);
    }

    public BigDecimalFilter precio() {
        if (precio == null) {
            setPrecio(new BigDecimalFilter());
        }
        return precio;
    }

    public void setPrecio(BigDecimalFilter precio) {
        this.precio = precio;
    }

    public BigDecimalFilter getPrecioOferta() {
        return precioOferta;
    }

    public Optional<BigDecimalFilter> optionalPrecioOferta() {
        return Optional.ofNullable(precioOferta);
    }

    public BigDecimalFilter precioOferta() {
        if (precioOferta == null) {
            setPrecioOferta(new BigDecimalFilter());
        }
        return precioOferta;
    }

    public void setPrecioOferta(BigDecimalFilter precioOferta) {
        this.precioOferta = precioOferta;
    }

    public IntegerFilter getStock() {
        return stock;
    }

    public Optional<IntegerFilter> optionalStock() {
        return Optional.ofNullable(stock);
    }

    public IntegerFilter stock() {
        if (stock == null) {
            setStock(new IntegerFilter());
        }
        return stock;
    }

    public void setStock(IntegerFilter stock) {
        this.stock = stock;
    }

    public IntegerFilter getStockMinimo() {
        return stockMinimo;
    }

    public Optional<IntegerFilter> optionalStockMinimo() {
        return Optional.ofNullable(stockMinimo);
    }

    public IntegerFilter stockMinimo() {
        if (stockMinimo == null) {
            setStockMinimo(new IntegerFilter());
        }
        return stockMinimo;
    }

    public void setStockMinimo(IntegerFilter stockMinimo) {
        this.stockMinimo = stockMinimo;
    }

    public StringFilter getSku() {
        return sku;
    }

    public Optional<StringFilter> optionalSku() {
        return Optional.ofNullable(sku);
    }

    public StringFilter sku() {
        if (sku == null) {
            setSku(new StringFilter());
        }
        return sku;
    }

    public void setSku(StringFilter sku) {
        this.sku = sku;
    }

    public EstadoProductoFilter getEstado() {
        return estado;
    }

    public Optional<EstadoProductoFilter> optionalEstado() {
        return Optional.ofNullable(estado);
    }

    public EstadoProductoFilter estado() {
        if (estado == null) {
            setEstado(new EstadoProductoFilter());
        }
        return estado;
    }

    public void setEstado(EstadoProductoFilter estado) {
        this.estado = estado;
    }

    public LocalDateFilter getFechaIngreso() {
        return fechaIngreso;
    }

    public Optional<LocalDateFilter> optionalFechaIngreso() {
        return Optional.ofNullable(fechaIngreso);
    }

    public LocalDateFilter fechaIngreso() {
        if (fechaIngreso == null) {
            setFechaIngreso(new LocalDateFilter());
        }
        return fechaIngreso;
    }

    public void setFechaIngreso(LocalDateFilter fechaIngreso) {
        this.fechaIngreso = fechaIngreso;
    }

    public LongFilter getCategoriaId() {
        return categoriaId;
    }

    public Optional<LongFilter> optionalCategoriaId() {
        return Optional.ofNullable(categoriaId);
    }

    public LongFilter categoriaId() {
        if (categoriaId == null) {
            setCategoriaId(new LongFilter());
        }
        return categoriaId;
    }

    public void setCategoriaId(LongFilter categoriaId) {
        this.categoriaId = categoriaId;
    }

    public LongFilter getProveedorId() {
        return proveedorId;
    }

    public Optional<LongFilter> optionalProveedorId() {
        return Optional.ofNullable(proveedorId);
    }

    public LongFilter proveedorId() {
        if (proveedorId == null) {
            setProveedorId(new LongFilter());
        }
        return proveedorId;
    }

    public void setProveedorId(LongFilter proveedorId) {
        this.proveedorId = proveedorId;
    }

    public LongFilter getEtiquetaId() {
        return etiquetaId;
    }

    public Optional<LongFilter> optionalEtiquetaId() {
        return Optional.ofNullable(etiquetaId);
    }

    public LongFilter etiquetaId() {
        if (etiquetaId == null) {
            setEtiquetaId(new LongFilter());
        }
        return etiquetaId;
    }

    public void setEtiquetaId(LongFilter etiquetaId) {
        this.etiquetaId = etiquetaId;
    }

    public Boolean getDistinct() {
        return distinct;
    }

    public Optional<Boolean> optionalDistinct() {
        return Optional.ofNullable(distinct);
    }

    public Boolean distinct() {
        if (distinct == null) {
            setDistinct(true);
        }
        return distinct;
    }

    public void setDistinct(Boolean distinct) {
        this.distinct = distinct;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (o == null || getClass() != o.getClass()) {
            return false;
        }
        final ProductoCriteria that = (ProductoCriteria) o;
        return (
            Objects.equals(id, that.id) &&
            Objects.equals(nombre, that.nombre) &&
            Objects.equals(descripcion, that.descripcion) &&
            Objects.equals(precio, that.precio) &&
            Objects.equals(precioOferta, that.precioOferta) &&
            Objects.equals(stock, that.stock) &&
            Objects.equals(stockMinimo, that.stockMinimo) &&
            Objects.equals(sku, that.sku) &&
            Objects.equals(estado, that.estado) &&
            Objects.equals(fechaIngreso, that.fechaIngreso) &&
            Objects.equals(categoriaId, that.categoriaId) &&
            Objects.equals(proveedorId, that.proveedorId) &&
            Objects.equals(etiquetaId, that.etiquetaId) &&
            Objects.equals(distinct, that.distinct)
        );
    }

    @Override
    public int hashCode() {
        return Objects.hash(
            id,
            nombre,
            descripcion,
            precio,
            precioOferta,
            stock,
            stockMinimo,
            sku,
            estado,
            fechaIngreso,
            categoriaId,
            proveedorId,
            etiquetaId,
            distinct
        );
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "ProductoCriteria{" +
            optionalId().map(f -> "id=" + f + ", ").orElse("") +
            optionalNombre().map(f -> "nombre=" + f + ", ").orElse("") +
            optionalDescripcion().map(f -> "descripcion=" + f + ", ").orElse("") +
            optionalPrecio().map(f -> "precio=" + f + ", ").orElse("") +
            optionalPrecioOferta().map(f -> "precioOferta=" + f + ", ").orElse("") +
            optionalStock().map(f -> "stock=" + f + ", ").orElse("") +
            optionalStockMinimo().map(f -> "stockMinimo=" + f + ", ").orElse("") +
            optionalSku().map(f -> "sku=" + f + ", ").orElse("") +
            optionalEstado().map(f -> "estado=" + f + ", ").orElse("") +
            optionalFechaIngreso().map(f -> "fechaIngreso=" + f + ", ").orElse("") +
            optionalCategoriaId().map(f -> "categoriaId=" + f + ", ").orElse("") +
            optionalProveedorId().map(f -> "proveedorId=" + f + ", ").orElse("") +
            optionalEtiquetaId().map(f -> "etiquetaId=" + f + ", ").orElse("") +
            optionalDistinct().map(f -> "distinct=" + f + ", ").orElse("") +
        "}";
    }
}
