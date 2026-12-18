package br.com.leandro.registro_estudos.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RegistroEstudoRequest(
   @NotBlank @Size(max = 80) String assunto , 
    @NotNull @Min(1) @Max(480) Integer minutos
) {
    public RegistroEstudoRequest{
        if(assunto != null){
            assunto = assunto.trim();
        }
    }
}
