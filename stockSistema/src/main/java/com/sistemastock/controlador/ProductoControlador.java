package com.sistemastock.controlador;

import com.sistemastock.modelo.Producto;
import com.sistemastock.servicio.ServiceStruct;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/Producto")

public class ProductoControlador extends ControllerStruct<Producto,Long>{

    protected ProductoControlador(ServiceStruct<Producto, Long> service) {
        super(service);
    }

    @PostMapping
    public Producto create(@RequestBody Producto a) { return service.add(a); }

    @PutMapping("/{id}")
    public Producto update(@PathVariable Long id, @RequestBody Producto a) {
        a.setId(id);
        return service.update(a);

    }
}
