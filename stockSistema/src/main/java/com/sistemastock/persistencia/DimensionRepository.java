package com.sistemastock.persistencia;

import org.springframework.data.jpa.repository.JpaRepository;
import com.sistemastock.modelo.*;

import java.util.Optional;

public interface DimensionRepository extends JpaRepository<Dimension, Long> {

    @Override
    Optional<Dimension> findById(Long aLong);
}
