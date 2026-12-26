package com.sistemastock.controlador;

import com.sistemastock.modelo.Producto;
import com.sistemastock.servicio.ProductoServicio;
import com.sistemastock.servicio.ServiceStruct;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/Producto")

public class ProductoControlador extends ControllerStruct<Producto,Long, ProductoServicio>{

    protected ProductoControlador(ProductoServicio service) {
        super(service);
    }



    @PostMapping
    public Producto create(@RequestBody Producto a) { return service.add(a); }

    @PutMapping("/{id}")
    public Producto update(@PathVariable Long id, @RequestBody Producto a) {
        a.setId(id);
        return service.update(a);

    }

    @GetMapping("/{id}")
    public List<Producto> findByNombre(@PathVariable String nom){return service.findByNombre(nom);}
}
