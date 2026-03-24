package com.mycompany.myapp.service.criteria;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.Objects;
import java.util.function.BiFunction;
import java.util.function.Function;
import org.assertj.core.api.Condition;
import org.junit.jupiter.api.Test;

class CategoriaCriteriaTest {

    @Test
    void newCategoriaCriteriaHasAllFiltersNullTest() {
        var categoriaCriteria = new CategoriaCriteria();
        assertThat(categoriaCriteria).is(criteriaFiltersAre(Objects::isNull));
    }

    @Test
    void categoriaCriteriaFluentMethodsCreatesFiltersTest() {
        var categoriaCriteria = new CategoriaCriteria();

        setAllFilters(categoriaCriteria);

        assertThat(categoriaCriteria).is(criteriaFiltersAre(Objects::nonNull));
    }

    @Test
    void categoriaCriteriaCopyCreatesNullFilterTest() {
        var categoriaCriteria = new CategoriaCriteria();
        var copy = categoriaCriteria.copy();

        assertThat(categoriaCriteria).satisfies(
            criteria ->
                assertThat(criteria).is(
                    copyFiltersAre(copy, (a, b) -> (a == null || a instanceof Boolean) ? a == b : (a != b && a.equals(b)))
                ),
            criteria -> assertThat(criteria).isEqualTo(copy),
            criteria -> assertThat(criteria).hasSameHashCodeAs(copy)
        );

        assertThat(copy).satisfies(
            criteria -> assertThat(criteria).is(criteriaFiltersAre(Objects::isNull)),
            criteria -> assertThat(criteria).isEqualTo(categoriaCriteria)
        );
    }

    @Test
    void categoriaCriteriaCopyDuplicatesEveryExistingFilterTest() {
        var categoriaCriteria = new CategoriaCriteria();
        setAllFilters(categoriaCriteria);

        var copy = categoriaCriteria.copy();

        assertThat(categoriaCriteria).satisfies(
            criteria ->
                assertThat(criteria).is(
                    copyFiltersAre(copy, (a, b) -> (a == null || a instanceof Boolean) ? a == b : (a != b && a.equals(b)))
                ),
            criteria -> assertThat(criteria).isEqualTo(copy),
            criteria -> assertThat(criteria).hasSameHashCodeAs(copy)
        );

        assertThat(copy).satisfies(
            criteria -> assertThat(criteria).is(criteriaFiltersAre(Objects::nonNull)),
            criteria -> assertThat(criteria).isEqualTo(categoriaCriteria)
        );
    }

    @Test
    void toStringVerifier() {
        var categoriaCriteria = new CategoriaCriteria();

        assertThat(categoriaCriteria).hasToString("CategoriaCriteria{}");
    }

    private static void setAllFilters(CategoriaCriteria categoriaCriteria) {
        categoriaCriteria.id();
        categoriaCriteria.nombre();
        categoriaCriteria.descripcion();
        categoriaCriteria.icono();
        categoriaCriteria.activo();
        categoriaCriteria.distinct();
    }

    private static Condition<CategoriaCriteria> criteriaFiltersAre(Function<Object, Boolean> condition) {
        return new Condition<>(
            criteria ->
                condition.apply(criteria.getId()) &&
                condition.apply(criteria.getNombre()) &&
                condition.apply(criteria.getDescripcion()) &&
                condition.apply(criteria.getIcono()) &&
                condition.apply(criteria.getActivo()) &&
                condition.apply(criteria.getDistinct()),
            "every filter matches"
        );
    }

    private static Condition<CategoriaCriteria> copyFiltersAre(CategoriaCriteria copy, BiFunction<Object, Object, Boolean> condition) {
        return new Condition<>(
            criteria ->
                condition.apply(criteria.getId(), copy.getId()) &&
                condition.apply(criteria.getNombre(), copy.getNombre()) &&
                condition.apply(criteria.getDescripcion(), copy.getDescripcion()) &&
                condition.apply(criteria.getIcono(), copy.getIcono()) &&
                condition.apply(criteria.getActivo(), copy.getActivo()) &&
                condition.apply(criteria.getDistinct(), copy.getDistinct()),
            "every filter matches"
        );
    }
}
