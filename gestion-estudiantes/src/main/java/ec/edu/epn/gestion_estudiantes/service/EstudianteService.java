package ec.edu.epn.gestion_estudiantes.service;

import ec.edu.epn.gestion_estudiantes.model.Estudiante;
import ec.edu.epn.gestion_estudiantes.repository.EstudianteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EstudianteService {

    private final EstudianteRepository repository;

    public Estudiante registrar(Estudiante estudiante) {
        if (repository.existsByCedula(estudiante.getCedula())) {
            throw new DataIntegrityViolationException("Ya existe un estudiante registrado con ese número de documento");
        }
        return repository.save(estudiante);
    }
}
