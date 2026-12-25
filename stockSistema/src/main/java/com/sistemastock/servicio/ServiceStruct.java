package com.sistemastock.servicio;

import java.util.List;
import java.util.Optional;

public interface ServiceStruct <T,ID>{
    List<T> findAll();
    Optional<T> findById(ID id);
    T add(T t);
    void deleteById(ID id);
    T update(T t);


}
