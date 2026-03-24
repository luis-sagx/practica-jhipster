package com.mycompany.myapp.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class ProductoTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2L * Integer.MAX_VALUE));
    private static final AtomicInteger intCount = new AtomicInteger(random.nextInt() + (2 * Short.MAX_VALUE));

    public static Producto getProductoSample1() {
        return new Producto().id(1L).nombre("nombre1").descripcion("descripcion1").stock(1).stockMinimo(1).sku("sku1");
    }

    public static Producto getProductoSample2() {
        return new Producto().id(2L).nombre("nombre2").descripcion("descripcion2").stock(2).stockMinimo(2).sku("sku2");
    }

    public static Producto getProductoRandomSampleGenerator() {
        return new Producto()
            .id(longCount.incrementAndGet())
            .nombre(UUID.randomUUID().toString())
            .descripcion(UUID.randomUUID().toString())
            .stock(intCount.incrementAndGet())
            .stockMinimo(intCount.incrementAndGet())
            .sku(UUID.randomUUID().toString());
    }
}
