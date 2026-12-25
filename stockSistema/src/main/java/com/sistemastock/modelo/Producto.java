package com.sistemastock.modelo;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
@ToString


public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id ;
    private String nombre;
    private String marca;
    private double precioprov;
    private double precioventa;

    @ManyToOne(cascade = CascadeType.PERSIST)
    @JoinColumn(name = "cat_id")
    private Categoria categoria;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "dim_id")
    private Dimension dim;

    private String color;
    private int cantidad;



}
