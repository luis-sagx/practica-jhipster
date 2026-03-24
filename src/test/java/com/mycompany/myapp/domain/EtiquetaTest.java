package com.mycompany.myapp.domain;

import static com.mycompany.myapp.domain.EtiquetaTestSamples.*;
import static com.mycompany.myapp.domain.ProductoTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.mycompany.myapp.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class EtiquetaTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Etiqueta.class);
        Etiqueta etiqueta1 = getEtiquetaSample1();
        Etiqueta etiqueta2 = new Etiqueta();
        assertThat(etiqueta1).isNotEqualTo(etiqueta2);

        etiqueta2.setId(etiqueta1.getId());
        assertThat(etiqueta1).isEqualTo(etiqueta2);

        etiqueta2 = getEtiquetaSample2();
        assertThat(etiqueta1).isNotEqualTo(etiqueta2);
    }

    @Test
    void productoTest() {
        Etiqueta etiqueta = getEtiquetaRandomSampleGenerator();
        Producto productoBack = getProductoRandomSampleGenerator();

        etiqueta.addProducto(productoBack);
        assertThat(etiqueta.getProductos()).containsOnly(productoBack);
        assertThat(productoBack.getEtiquetas()).containsOnly(etiqueta);

        etiqueta.removeProducto(productoBack);
        assertThat(etiqueta.getProductos()).doesNotContain(productoBack);
        assertThat(productoBack.getEtiquetas()).doesNotContain(etiqueta);

        etiqueta.productos(new HashSet<>(Set.of(productoBack)));
        assertThat(etiqueta.getProductos()).containsOnly(productoBack);
        assertThat(productoBack.getEtiquetas()).containsOnly(etiqueta);

        etiqueta.setProductos(new HashSet<>());
        assertThat(etiqueta.getProductos()).doesNotContain(productoBack);
        assertThat(productoBack.getEtiquetas()).doesNotContain(etiqueta);
    }
}
