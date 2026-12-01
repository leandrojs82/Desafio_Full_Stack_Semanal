package com.desafios.checklist.dto;

public record TarefaResponse(
    Long id,
    String descricao,
    boolean concluida
){
}
