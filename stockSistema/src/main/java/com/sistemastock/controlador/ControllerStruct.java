package com.sistemastock.controlador;


import org.springframework.web.bind.annotation.*;
import com.sistemastock.servicio.ServiceStruct;

import java.util.List;
import java.util.Optional;

public abstract class ControllerStruct <T,ID> {

    protected final ServiceStruct<T, ID> service;

    protected ControllerStruct(ServiceStruct<T, ID> service) {
        this.service = service;
    }

    @GetMapping
    public List<T> findAll(){ return service.findAll(); }

    @GetMapping("/{id}")
    public Optional<T> findById(@PathVariable ID id){return service.findById(id);}

    @DeleteMapping("/{id}")
    public void delete(@PathVariable ID id) { service.deleteById(id); }



}
