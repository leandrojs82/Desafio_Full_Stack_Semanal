package br.com.leandro.registro_estudos.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import br.com.leandro.registro_estudos.dto.RegistroEstudoRequest;
import br.com.leandro.registro_estudos.dto.RegistroEstudoResponse;
import br.com.leandro.registro_estudos.dto.ResumoEstudosResponse;
import br.com.leandro.registro_estudos.model.RegistroEstudo;
import br.com.leandro.registro_estudos.repository.RegistroEstudoRepository;

@Service
public class RegistroEstudoService {
    
private final RegistroEstudoRepository registroEstudoRepository;

    public RegistroEstudoService(RegistroEstudoRepository registroEstudoRepository) {
        this.registroEstudoRepository = registroEstudoRepository;
    }

    public RegistroEstudoResponse cadastrar(RegistroEstudoRequest dados){
        RegistroEstudo registroEstudo = new RegistroEstudo();
        registroEstudo.setAssunto(dados.assunto());
        registroEstudo.setMinutos(dados.minutos());

        RegistroEstudo salvo = registroEstudoRepository.save(registroEstudo);
        return new RegistroEstudoResponse(
            salvo.getId(),
            salvo.getAssunto(), 
            salvo.getMinutos()
        );
    }

    public List<RegistroEstudoResponse> listar(){
        List<RegistroEstudo> registros = registroEstudoRepository.findAll(Sort.by("id"));

        List<RegistroEstudoResponse> respostas = new ArrayList<>();

        for (RegistroEstudo registro : registros) {
            RegistroEstudoResponse resposta = new RegistroEstudoResponse(
                registro.getId(),
                registro.getAssunto(),
                registro.getMinutos()
            );
            respostas.add(resposta);
        }
        return respostas;
    }

    public ResumoEstudosResponse resumir(){
        List<RegistroEstudo> registros = registroEstudoRepository.findAll();

        long quantidadeSessoes = registros.size();
        long totalMinutos = 0;
        for (RegistroEstudo registro : registros) {
            totalMinutos = totalMinutos + registro.getMinutos();
        }
        return new ResumoEstudosResponse( quantidadeSessoes, totalMinutos);
    }

}
