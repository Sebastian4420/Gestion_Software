package ec.edu.epn.gestion_estudiantes.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = CedulaValidaValidator.class)
@Target({ElementType.FIELD})
@Retention(RetentionPolicy.RUNTIME)
public @interface CedulaValida {
    String message() default "La cédula ingresada no es válida";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
