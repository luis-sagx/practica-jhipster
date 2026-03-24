package com.mycompany.myapp.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class CategoriaTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2L * Integer.MAX_VALUE));

    public static Categoria getCategoriaSample1() {
        return new Categoria().id(1L).nombre("nombre1").descripcion("descripcion1").icono("icono1");
    }

    public static Categoria getCategoriaSample2() {
        return new Categoria().id(2L).nombre("nombre2").descripcion("descripcion2").icono("icono2");
    }

    public static Categoria getCategoriaRandomSampleGenerator() {
        return new Categoria()
            .id(longCount.incrementAndGet())
            .nombre(UUID.randomUUID().toString())
            .descripcion(UUID.randomUUID().toString())
            .icono(UUID.randomUUID().toString());
    }
}
