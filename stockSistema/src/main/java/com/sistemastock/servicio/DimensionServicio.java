package com.sistemastock.servicio;

import com.sistemastock.modelo.Dimension;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import com.sistemastock.persistencia.DimensionRepository;

import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class DimensionServicio implements ServiceStruct <Dimension, Long>{

    private DimensionRepository repo;

    @Override
    public List<Dimension> findAll() {
        return repo.findAll();
    }

    @Override
    public Optional<Dimension> findById(Long aLong) {
        return repo.findById(aLong);
    }

    @Override
    public Dimension add(Dimension dimension) {
        return repo.save(dimension);
    }

    @Override
    public void deleteById(Long aLong) {
        repo.deleteById(aLong);
    }

    @Override
    public Dimension update(Dimension dimension) {

        return repo.save(dimension);
    }


}
