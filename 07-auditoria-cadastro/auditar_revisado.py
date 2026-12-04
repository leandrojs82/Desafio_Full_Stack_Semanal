import pandas as pd

# Lê o arquivo original; ele não será sobrescrito.
participantes = pd.read_csv("participantes.csv")
quantidade_original = len(participantes)

# Trabalha em uma cópia, preservando os dados originais na memória.
participantes_limpos = participantes.copy()

# Remove espaços externos e transforma textos vazios em valores ausentes.
for coluna in ["nome", "email", "cidade"]:
    participantes_limpos[coluna] = (
        participantes_limpos[coluna].str.strip().replace("", pd.NA)
    )

# Padroniza os textos antes de validar os cadastros.
participantes_limpos["email"] = participantes_limpos["email"].str.lower()
participantes_limpos["cidade"] = participantes_limpos["cidade"].str.upper()

# Mantém a primeira ocorrência de cada identificador.
participantes_limpos = participantes_limpos.drop_duplicates(
    subset=["id"], keep="first"
).copy()
duplicatas_removidas = quantidade_original - len(participantes_limpos)

# A ausência de cidade não invalida o cadastro.
participantes_limpos["cidade"] = participantes_limpos["cidade"].fillna(
    "NÃO INFORMADA"
)

# Verifica a presença de nome e e-mail.
nome_preenchido = participantes_limpos["nome"].notna()
email_preenchido = participantes_limpos["email"].notna()
campos_obrigatorios_preenchidos = nome_preenchido & email_preenchido

# Validação didática: texto sem espaços nos dois lados de um único @.
# Esta regra não comprova que a caixa de e-mail existe.
email_formato_valido = participantes_limpos["email"].str.fullmatch(
    r"[^@\s]+@[^@\s]+", na=False
)
cadastro_valido = campos_obrigatorios_preenchidos & email_formato_valido

# Separa os aprovados e os registros que precisam de revisão.
# O símbolo ~ inverte a condição booleana.
validos = participantes_limpos.loc[cadastro_valido].copy()
revisar = participantes_limpos.loc[~cadastro_valido].copy()

# Calcula o percentual sobre os registros únicos.
# Se o arquivo estiver sem participantes, evita uma divisão por zero.
total_unicos = len(participantes_limpos)
percentual_validos = (
    (len(validos) / total_unicos) * 100 if total_unicos > 0 else 0.0
)

print(f"Quantidade original de linhas: {quantidade_original}")
print(f"Duplicatas removidas: {duplicatas_removidas}")
print(f"Registros únicos: {total_unicos}")
print(f"Quantidade de válidos: {len(validos)}")
print(f"Quantidade para revisão: {len(revisar)}")
print(f"Percentual de cadastros válidos: {percentual_validos:.2f}%")
print(f"Válidos + revisão: {len(validos) + len(revisar)}")
print("\nCadastros para revisão:")
print(revisar[["id", "nome", "email"]])

# Exporta sem índice e com codificação que facilita os acentos no Excel.
# Execute o script no terminal dentro da pasta do projeto.
validos.to_csv("validos.csv", index=False, encoding="utf-8-sig")
revisar.to_csv("revisar.csv", index=False, encoding="utf-8-sig")
print("\nArquivos validos.csv e revisar.csv exportados.")
