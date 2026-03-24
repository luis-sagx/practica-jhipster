package com.mycompany.myapp.service.dto;

import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

/**
 * A DTO for the {@link com.mycompany.myapp.domain.Etiqueta} entity.
 */
@SuppressWarnings("common-java:DuplicatedBlocks")
public class EtiquetaDTO implements Serializable {

    private Long id;

    @NotNull
    @Size(min = 2, max = 30)
    private String nombre;

    @Size(max = 10)
    private String color;

    private Set<ProductoDTO> productos = new HashSet<>();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public Set<ProductoDTO> getProductos() {
        return productos;
    }

    public void setProductos(Set<ProductoDTO> productos) {
        this.productos = productos;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof EtiquetaDTO)) {
            return false;
        }

        EtiquetaDTO etiquetaDTO = (EtiquetaDTO) o;
        if (this.id == null) {
            return false;
        }
        return Objects.equals(this.id, etiquetaDTO.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(this.id);
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "EtiquetaDTO{" +
            "id=" + getId() +
            ", nombre='" + getNombre() + "'" +
            ", color='" + getColor() + "'" +
            ", productos=" + getProductos() +
            "}";
    }
}
