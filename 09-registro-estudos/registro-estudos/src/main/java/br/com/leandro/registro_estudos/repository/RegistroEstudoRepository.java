package br.com.leandro.registro_estudos.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.leandro.registro_estudos.model.RegistroEstudo;

public interface RegistroEstudoRepository extends JpaRepository<RegistroEstudo, Long> {
    
}
