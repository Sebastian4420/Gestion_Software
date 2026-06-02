package ec.edu.epn.gestion_estudiantes.controller;

import ec.edu.epn.gestion_estudiantes.model.Estudiante;
import ec.edu.epn.gestion_estudiantes.service.EstudianteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/estudiantes")
@RequiredArgsConstructor
public class EstudianteController {

    private final EstudianteService service;

    @PostMapping
    public ResponseEntity<Map<String, String>> registrar(@Valid @RequestBody Estudiante estudiante) {
        service.registrar(estudiante);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Estudiante registrado correctamente"));
    }
}
