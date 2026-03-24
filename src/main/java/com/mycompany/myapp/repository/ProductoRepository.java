package com.mycompany.myapp.repository;

import com.mycompany.myapp.domain.Producto;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Producto entity.
 *
 * When extending this class, extend ProductoRepositoryWithBagRelationships too.
 * For more information refer to https://github.com/jhipster/generator-jhipster/issues/17990.
 */
@Repository
public interface ProductoRepository
    extends ProductoRepositoryWithBagRelationships, JpaRepository<Producto, Long>, JpaSpecificationExecutor<Producto>
{
    default Optional<Producto> findOneWithEagerRelationships(Long id) {
        return this.fetchBagRelationships(this.findOneWithToOneRelationships(id));
    }

    default List<Producto> findAllWithEagerRelationships() {
        return this.fetchBagRelationships(this.findAllWithToOneRelationships());
    }

    default Page<Producto> findAllWithEagerRelationships(Pageable pageable) {
        return this.fetchBagRelationships(this.findAllWithToOneRelationships(pageable));
    }

    @Query(
        value = "select producto from Producto producto left join fetch producto.categoria left join fetch producto.proveedor",
        countQuery = "select count(producto) from Producto producto"
    )
    Page<Producto> findAllWithToOneRelationships(Pageable pageable);

    @Query("select producto from Producto producto left join fetch producto.categoria left join fetch producto.proveedor")
    List<Producto> findAllWithToOneRelationships();

    @Query(
        "select producto from Producto producto left join fetch producto.categoria left join fetch producto.proveedor where producto.id =:id"
    )
    Optional<Producto> findOneWithToOneRelationships(@Param("id") Long id);
}
