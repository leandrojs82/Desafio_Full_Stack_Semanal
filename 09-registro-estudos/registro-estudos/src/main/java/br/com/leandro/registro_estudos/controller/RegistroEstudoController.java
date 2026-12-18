package br.com.leandro.registro_estudos.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import br.com.leandro.registro_estudos.dto.RegistroEstudoRequest;
import br.com.leandro.registro_estudos.dto.RegistroEstudoResponse;
import br.com.leandro.registro_estudos.dto.ResumoEstudosResponse;
import br.com.leandro.registro_estudos.service.RegistroEstudoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.RequestParam;



@RestController
@RequestMapping("/sessoes")
public class RegistroEstudoController {
    
    private final RegistroEstudoService service;

    public RegistroEstudoController(RegistroEstudoService service) {
        this.service = service;
    }

    @GetMapping
    public List<RegistroEstudoResponse> listar() {
        return service.listar();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RegistroEstudoResponse cadastrar(
        @Valid @RequestBody RegistroEstudoRequest dados) {
        return service.cadastrar(dados);
    }

    @GetMapping("/resumo")
    public ResumoEstudosResponse resumir() {
        return service.resumir();
    }
}
