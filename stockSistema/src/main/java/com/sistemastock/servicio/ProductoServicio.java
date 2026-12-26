package com.sistemastock.servicio;

import com.sistemastock.modelo.Categoria;
import com.sistemastock.modelo.Producto;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import com.sistemastock.persistencia.ProductoRepository;

import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class ProductoServicio implements ServiceStruct<Producto,Long> {

    private ProductoRepository repo;

    @Override
    public List<Producto> findAll() {
        return repo.findAll();
    }

    @Override
    public Optional<Producto> findById(Long aLong) {
        return repo.findById(aLong);
    }

    @Override
    public Producto add(Producto producto) {
        return repo.save(producto);
    }

    @Override
    public void deleteById(Long aLong) {
        repo.deleteById(aLong);
    }

    @Override
    public Producto update(Producto producto) {
        return repo.save(producto);
    }

    public List<Producto> findByCategoria(Categoria cat){
        return repo.findByCategoria(cat);
    }

    public List<Producto> findByNombre(String nom){
        return repo.findByNombre(nom);
    }
}
