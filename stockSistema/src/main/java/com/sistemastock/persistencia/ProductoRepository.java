package com.sistemastock.persistencia;

import com.sistemastock.modelo.Categoria;
import com.sistemastock.modelo.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

    List<Producto> findByCategoria (Categoria cat);
    List<Producto> findByNombre(String nom);


}
