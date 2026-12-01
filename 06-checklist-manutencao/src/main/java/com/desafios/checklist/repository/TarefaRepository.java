package com.desafios.checklist.repository;

import com.desafios.checklist.model.Tarefa;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TarefaRepository extends JpaRepository<Tarefa, Long>{

}
