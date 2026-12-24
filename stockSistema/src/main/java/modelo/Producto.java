package modelo;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.AutoConfigureOrder;
import modelo.*;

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

    @OneToOne
    @JoinColumn(name = "cat_id")
    private Categoria cat;
    @OneToOne
    @JoinColumn(name = "dim_id")
    private Dimension dim;

    private String color;
    private int cantidad;


}
