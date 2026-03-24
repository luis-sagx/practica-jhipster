package com.mycompany.myapp.service.mapper;

import static com.mycompany.myapp.domain.EtiquetaAsserts.*;
import static com.mycompany.myapp.domain.EtiquetaTestSamples.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class EtiquetaMapperTest {

    private EtiquetaMapper etiquetaMapper;

    @BeforeEach
    void setUp() {
        etiquetaMapper = new EtiquetaMapperImpl();
    }

    @Test
    void shouldConvertToDtoAndBack() {
        var expected = getEtiquetaSample1();
        var actual = etiquetaMapper.toEntity(etiquetaMapper.toDto(expected));
        assertEtiquetaAllPropertiesEquals(expected, actual);
    }
}
