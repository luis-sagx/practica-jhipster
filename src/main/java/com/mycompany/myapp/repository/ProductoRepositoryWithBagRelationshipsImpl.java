package com.mycompany.myapp.repository;

import com.mycompany.myapp.domain.Producto;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;

/**
 * Utility repository to load bag relationships based on https://vladmihalcea.com/hibernate-multiplebagfetchexception/
 */
public class ProductoRepositoryWithBagRelationshipsImpl implements ProductoRepositoryWithBagRelationships {

    private static final String ID_PARAMETER = "id";
    private static final String PRODUCTOS_PARAMETER = "productos";

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<Producto> fetchBagRelationships(Optional<Producto> producto) {
        return producto.map(this::fetchEtiquetas);
    }

    @Override
    public Page<Producto> fetchBagRelationships(Page<Producto> productos) {
        return new PageImpl<>(fetchBagRelationships(productos.getContent()), productos.getPageable(), productos.getTotalElements());
    }

    @Override
    public List<Producto> fetchBagRelationships(List<Producto> productos) {
        return Optional.of(productos).map(this::fetchEtiquetas).orElse(Collections.emptyList());
    }

    Producto fetchEtiquetas(Producto result) {
        return entityManager
            .createQuery(
                "select producto from Producto producto left join fetch producto.etiquetas where producto.id = :id",
                Producto.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<Producto> fetchEtiquetas(List<Producto> productos) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, productos.size()).forEach(index -> order.put(productos.get(index).getId(), index));
        List<Producto> result = entityManager
            .createQuery(
                "select producto from Producto producto left join fetch producto.etiquetas where producto in :productos",
                Producto.class
            )
            .setParameter(PRODUCTOS_PARAMETER, productos)
            .getResultList();
        Collections.sort(result, (o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
