package com.sistemastock.servicio;

import com.sistemastock.modelo.Categoria;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import com.sistemastock.persistencia.CategoriaRepository;

import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class CategoriaServicio implements ServiceStruct<Categoria,Long>{

    private CategoriaRepository repo;


    @Override
    public List<Categoria> findAll() {
        return repo.findAll();
    }

    @Override
    public Optional<Categoria> findById(Long aLong) {
        return repo.findById(aLong) ;
    }

    @Override
    public Categoria add(Categoria categoria) {
        return repo.save(categoria);
    }

    @Override
    public void deleteById(Long aLong) {
        repo.deleteById(aLong);

    }

    @Override
    public Categoria update(Categoria categoria) {
        return repo.save(categoria);

    }
}
