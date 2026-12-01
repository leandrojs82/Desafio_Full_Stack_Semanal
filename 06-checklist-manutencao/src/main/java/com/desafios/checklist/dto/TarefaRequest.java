package com.desafios.checklist.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TarefaRequest(
        @NotBlank(message = "A descrição é obrigatória")
        @Size(max = 100, message = "A descrição deve ter até 100 caracteres")
        String descricao) {

    public TarefaRequest {
        if (descricao != null) {
            descricao = descricao.trim();
        }
    }
}
