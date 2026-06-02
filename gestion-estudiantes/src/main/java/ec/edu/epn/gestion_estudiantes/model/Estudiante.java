package ec.edu.epn.gestion_estudiantes.model;

import ec.edu.epn.gestion_estudiantes.validation.CedulaValida;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Pattern;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "estudiantes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Estudiante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Este campo es obligatorio")
    private String nombre;

    @NotBlank(message = "Este campo es obligatorio")
    private String apellido;

    @NotBlank(message = "Este campo es obligatorio")
    private String paisNacimiento;

    @NotBlank(message = "Este campo es obligatorio")
    private String ciudadNacimiento;

    @NotBlank(message = "Este campo es obligatorio")
    @CedulaValida
    @Column(unique = true, length = 10)
    private String cedula;

    @NotNull(message = "Este campo es obligatorio")
    @PastOrPresent(message = "La fecha de nacimiento no puede ser una fecha futura")
    private LocalDate fechaNacimiento;

    @NotBlank(message = "Este campo es obligatorio")
    private String direccion;

    @NotBlank(message = "Este campo es obligatorio")
    @Pattern(regexp = "\\d{7,}", message = "Ingrese un número de teléfono válido")
    private String telefono;
}
