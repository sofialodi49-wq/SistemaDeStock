package com.sistemastock.controlador;


import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.sistemastock.servicio.ServiceStruct;

import java.util.List;
import java.util.Optional;

@AllArgsConstructor
public abstract class ControllerStruct <T,ID, S extends ServiceStruct<T,ID>>{

    protected final S service;

    @GetMapping
    public List<T> findAll(){ return service.findAll(); }

    @GetMapping("/{id}")
    public Optional<T> findById(@PathVariable ID id){return service.findById(id);}

    @DeleteMapping("/{id}")
    public void delete(@PathVariable ID id) { service.deleteById(id); }



}
