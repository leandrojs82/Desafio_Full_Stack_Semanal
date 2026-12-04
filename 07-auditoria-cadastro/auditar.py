import pandas as pd
from pathlib import Path

print("Arquivo executado:", Path(__file__).resolve())
print("VERIFICAÇÃO NOVA")

# Lê o CSV e organiza os dados em uma tabela chamada DataFrame.
participantes = pd.read_csv("participantes.csv")

# Exibe as primeiras cinco linhas para inspecionar a leitura.
print(participantes.head())

# Mostra quantas linhas foram carregadas, sem contar o cabeçalho.
print(f"\nQuantidade original de linhas: {len(participantes)}")

# Verifica cada célula e conta os valores ausentes por coluna.
print("\nValores ausentes por coluna:")
print(participantes.isna().sum())

# Cria uma cópia para preservar os dados originais na memória.
participantes_limpos = participantes.copy()

# Remove espaços externos dos textos em cada coluna.
for coluna in ["nome", "email", "cidade"]:
    participantes_limpos[coluna] = participantes_limpos[coluna].str.strip()

# repr() deixa os limites do texto visíveis usando aspas.
print("\nComparação do primeiro e-mail:")
print("Antes:", repr(participantes.loc[0, "email"]))
print("Depois:", repr(participantes_limpos.loc[0, "email"]))

# Padroniza os e-mails em letras minúsculas.
participantes_limpos["email"] = participantes_limpos["email"].str.lower()

# Padroniza as cidades em letras maiúsculas.
participantes_limpos["cidade"] = participantes_limpos["cidade"].str.upper()

# print("\nCadastro após a padronização:")
print(participantes_limpos.head())

# Converte textos vazios em valores ausentes.
for coluna in ["nome", "email", "cidade"]:
    participantes_limpos[coluna] = participantes_limpos[coluna].replace("", pd.NA)

# print("\nValores ausentes após a limpeza:")
print(participantes_limpos.isna().sum())

# Guarda a quantidade antes de remover as duplicatas.
quantidade_antes = len(participantes_limpos)

# Mantém somente a primeira ocorrência de cada id.
participantes_limpos = participantes_limpos.drop_duplicates(
    subset=["id"],
    keep="first"
).copy()

# Calcula quantas linhas foram removidas.
duplicatas_removidas = quantidade_antes - len(participantes_limpos)

print(f"\nDuplicatas removidas: {duplicatas_removidas}")
print(f"Registros únicos: {len(participantes_limpos)}")

# Preenche cidades ausentes com uma identificação explícita.
participantes_limpos["cidade"] = participantes_limpos["cidade"].fillna(
    "NÃO INFORMADA"
)

# Exibe o participante de id 7 para conferir o preenchimento.
print("\nParticipante com cidade preenchida:")
print(
    participantes_limpos.loc[
        participantes_limpos["id"] == 7,
        ["id", "nome", "cidade"]
    ]
)

# Cada verificação retorna True para os campos preenchidos.
nome_preenchido = participantes_limpos["nome"].notna()
email_preenchido = participantes_limpos["email"].notna()

# O & exige que as duas condições sejam verdadeiras.
campos_obrigatorios_preenchidos = nome_preenchido & email_preenchido

print("\nNome e e-mail preenchidos:")
print(campos_obrigatorios_preenchidos)

nome_preenchido = participantes_limpos["nome"].notna()
email_preenchido = participantes_limpos["email"].notna()

# Verifica o formato didático do e-mail.
# fullmatch verifica o texto inteiro; na=False reprova valores ausentes.
email_formato_valido = participantes_limpos["email"].str.fullmatch(
    r"[^@\s]+@[^@\s]+",
    na=False
)

print("\nFormato do e-mail válido:")
print(email_formato_valido)

print("\nE-mail atual da Ana:")
print(repr(participantes_limpos.loc[0, "email"]))

for coluna in ["nome", "email", "cidade"]:
    participantes_limpos[coluna] = participantes_limpos[coluna].str.strip()

participantes_limpos["email"] = participantes_limpos["email"].str.lower()
participantes_limpos["cidade"] = participantes_limpos["cidade"].str.upper()

# Recalcula o formato usando os e-mails já limpos.
email_formato_valido = participantes_limpos["email"].str.fullmatch(
    r"[^@\s]+@[^@\s]+",
    na=False
)

# Exige campos obrigatórios preenchidos E formato de e-mail válido.
cadastro_valido = campos_obrigatorios_preenchidos & email_formato_valido

print("\nCadastro válido:")
print(cadastro_valido)

# Seleciona os registros aprovados pelas verificações.
validos = participantes_limpos.loc[cadastro_valido].copy()

# O ~ inverte a condição: seleciona os registros não aprovados.
revisar = participantes_limpos.loc[~cadastro_valido].copy()

print("\nCadastros para revisão:")
print(revisar[["id", "nome", "email"]])

print(f"\nQuantidade de válidos: {len(validos)}")
print(f"Quantidade para revisão: {len(revisar)}")

# Usa os registros únicos como base para calcular o percentual.
total_unicos = len(participantes_limpos)
percentual_validos = (len(validos) / total_unicos) * 100

print(f"\nPercentual de cadastros válidos: {percentual_validos:.2f}%")

# Confere se todos os registros únicos foram classificados.
print(f"Registros únicos: {total_unicos}")
print(f"Válidos + revisão: {len(validos) + len(revisar)}")

# Salva os cadastros sem incluir o índice do DataFrame.
validos.to_csv("validos.csv", index=False, encoding="utf-8-sig")
revisar.to_csv("revisar.csv", index=False, encoding="utf-8-sig")

print("\nArquivos validos.csv e revisar.csv exportados.")


