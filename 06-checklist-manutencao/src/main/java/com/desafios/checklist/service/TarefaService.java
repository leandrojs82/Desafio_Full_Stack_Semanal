package com.desafios.checklist.service;

import com.desafios.checklist.dto.TarefaRequest;
import com.desafios.checklist.dto.TarefaResponse;
import com.desafios.checklist.model.Tarefa;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.desafios.checklist.repository.TarefaRepository;

@Service
public class TarefaService {

    private final TarefaRepository repository;

    public TarefaService(TarefaRepository repository){
        this.repository = repository;
    }

    public TarefaResponse cadastrar(TarefaRequest request){
        Tarefa tarefa = new Tarefa();
        tarefa.setDescricao(request.descricao());

        Tarefa tarefaSalva = repository.save(tarefa);

        return new TarefaResponse(
            tarefaSalva.getId(),
            tarefaSalva.getDescricao(),
            tarefaSalva.isConcluida()
        );
    }

    public List<TarefaResponse> listar(){
        List<Tarefa> tarefas = repository.findAll(Sort.by("id"));
        List<TarefaResponse> repostas = new ArrayList<>();

        for(Tarefa tarefa : tarefas){
            repostas.add(new TarefaResponse(
                tarefa.getId(),
                tarefa.getDescricao(),
                tarefa.isConcluida()
            ));
        }
        return repostas;
    }

    public TarefaResponse concluir(Long id) {
    Tarefa tarefa = repository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Tarefa não encontrada"));

    tarefa.setConcluida(true);

    Tarefa tarefaSalva = repository.save(tarefa);

    return new TarefaResponse(
        tarefaSalva.getId(),
        tarefaSalva.getDescricao(),
        tarefaSalva.isConcluida()
    );
}

}
