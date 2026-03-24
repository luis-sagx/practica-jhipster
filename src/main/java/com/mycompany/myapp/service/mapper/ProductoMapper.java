package com.mycompany.myapp.service.mapper;

import com.mycompany.myapp.domain.Categoria;
import com.mycompany.myapp.domain.Etiqueta;
import com.mycompany.myapp.domain.Producto;
import com.mycompany.myapp.domain.Proveedor;
import com.mycompany.myapp.service.dto.CategoriaDTO;
import com.mycompany.myapp.service.dto.EtiquetaDTO;
import com.mycompany.myapp.service.dto.ProductoDTO;
import com.mycompany.myapp.service.dto.ProveedorDTO;
import java.util.Set;
import java.util.stream.Collectors;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Producto} and its DTO {@link ProductoDTO}.
 */
@Mapper(componentModel = "spring")
public interface ProductoMapper extends EntityMapper<ProductoDTO, Producto> {
    @Mapping(target = "categoria", source = "categoria", qualifiedByName = "categoriaNombre")
    @Mapping(target = "proveedor", source = "proveedor", qualifiedByName = "proveedorNombre")
    @Mapping(target = "etiquetas", source = "etiquetas", qualifiedByName = "etiquetaNombreSet")
    ProductoDTO toDto(Producto s);

    @Mapping(target = "removeEtiqueta", ignore = true)
    Producto toEntity(ProductoDTO productoDTO);

    @Named("categoriaNombre")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    @Mapping(target = "nombre", source = "nombre")
    CategoriaDTO toDtoCategoriaNombre(Categoria categoria);

    @Named("proveedorNombre")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    @Mapping(target = "nombre", source = "nombre")
    ProveedorDTO toDtoProveedorNombre(Proveedor proveedor);

    @Named("etiquetaNombre")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    @Mapping(target = "nombre", source = "nombre")
    EtiquetaDTO toDtoEtiquetaNombre(Etiqueta etiqueta);

    @Named("etiquetaNombreSet")
    default Set<EtiquetaDTO> toDtoEtiquetaNombreSet(Set<Etiqueta> etiqueta) {
        return etiqueta.stream().map(this::toDtoEtiquetaNombre).collect(Collectors.toSet());
    }
}
