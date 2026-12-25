package com.sistemastock.persistencia;

import com.sistemastock.modelo.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoriaRepository extends JpaRepository<Categoria,Long> {
    List<Categoria> findByTipo (String tipo);



}
