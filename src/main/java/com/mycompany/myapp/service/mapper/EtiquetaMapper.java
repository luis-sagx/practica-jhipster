package com.mycompany.myapp.service.mapper;

import com.mycompany.myapp.domain.Etiqueta;
import com.mycompany.myapp.domain.Producto;
import com.mycompany.myapp.service.dto.EtiquetaDTO;
import com.mycompany.myapp.service.dto.ProductoDTO;
import java.util.Set;
import java.util.stream.Collectors;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Etiqueta} and its DTO {@link EtiquetaDTO}.
 */
@Mapper(componentModel = "spring")
public interface EtiquetaMapper extends EntityMapper<EtiquetaDTO, Etiqueta> {
    @Mapping(target = "productos", source = "productos", qualifiedByName = "productoIdSet")
    EtiquetaDTO toDto(Etiqueta s);

    @Mapping(target = "productos", ignore = true)
    @Mapping(target = "removeProducto", ignore = true)
    Etiqueta toEntity(EtiquetaDTO etiquetaDTO);

    @Named("productoId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    ProductoDTO toDtoProductoId(Producto producto);

    @Named("productoIdSet")
    default Set<ProductoDTO> toDtoProductoIdSet(Set<Producto> producto) {
        return producto.stream().map(this::toDtoProductoId).collect(Collectors.toSet());
    }
}
