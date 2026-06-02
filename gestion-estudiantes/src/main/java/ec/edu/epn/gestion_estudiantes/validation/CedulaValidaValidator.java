package ec.edu.epn.gestion_estudiantes.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class CedulaValidaValidator implements ConstraintValidator<CedulaValida, String> {

    @Override
    public boolean isValid(String cedula, ConstraintValidatorContext context) {
        if (cedula == null || !cedula.matches("\\d{10}")) {
            return false;
        }

        int[] pesos = {2, 1, 2, 1, 2, 1, 2, 1, 2};
        int suma = 0;

        for (int i = 0; i < 9; i++) {
            int digito = Character.getNumericValue(cedula.charAt(i));
            int producto = digito * pesos[i];
            suma += (producto >= 10) ? producto - 9 : producto;
        }

        int digitoVerificador = Character.getNumericValue(cedula.charAt(9));
        int calculado = (10 - (suma % 10)) % 10;

        return digitoVerificador == calculado;
    }
}
