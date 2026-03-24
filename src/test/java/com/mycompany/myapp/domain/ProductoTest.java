package com.mycompany.myapp.domain;

import static com.mycompany.myapp.domain.CategoriaTestSamples.*;
import static com.mycompany.myapp.domain.EtiquetaTestSamples.*;
import static com.mycompany.myapp.domain.ProductoTestSamples.*;
import static com.mycompany.myapp.domain.ProveedorTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.mycompany.myapp.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class ProductoTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Producto.class);
        Producto producto1 = getProductoSample1();
        Producto producto2 = new Producto();
        assertThat(producto1).isNotEqualTo(producto2);

        producto2.setId(producto1.getId());
        assertThat(producto1).isEqualTo(producto2);

        producto2 = getProductoSample2();
        assertThat(producto1).isNotEqualTo(producto2);
    }

    @Test
    void categoriaTest() {
        Producto producto = getProductoRandomSampleGenerator();
        Categoria categoriaBack = getCategoriaRandomSampleGenerator();

        producto.setCategoria(categoriaBack);
        assertThat(producto.getCategoria()).isEqualTo(categoriaBack);

        producto.categoria(null);
        assertThat(producto.getCategoria()).isNull();
    }

    @Test
    void proveedorTest() {
        Producto producto = getProductoRandomSampleGenerator();
        Proveedor proveedorBack = getProveedorRandomSampleGenerator();

        producto.setProveedor(proveedorBack);
        assertThat(producto.getProveedor()).isEqualTo(proveedorBack);

        producto.proveedor(null);
        assertThat(producto.getProveedor()).isNull();
    }

    @Test
    void etiquetaTest() {
        Producto producto = getProductoRandomSampleGenerator();
        Etiqueta etiquetaBack = getEtiquetaRandomSampleGenerator();

        producto.addEtiqueta(etiquetaBack);
        assertThat(producto.getEtiquetas()).containsOnly(etiquetaBack);

        producto.removeEtiqueta(etiquetaBack);
        assertThat(producto.getEtiquetas()).doesNotContain(etiquetaBack);

        producto.etiquetas(new HashSet<>(Set.of(etiquetaBack)));
        assertThat(producto.getEtiquetas()).containsOnly(etiquetaBack);

        producto.setEtiquetas(new HashSet<>());
        assertThat(producto.getEtiquetas()).doesNotContain(etiquetaBack);
    }
}
