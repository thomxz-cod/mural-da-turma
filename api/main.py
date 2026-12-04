from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Mural da Turma")

# Libera o front-end (em outro endereço) para falar com esta API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# "Banco de dados" simples: uma lista na memória.
# Ela volta ao começo quando a API reinicia (veja a pegadinha da aula).
recados = [
    {"id": 1, "nome": "Professor Max", "mensagem": "Bem-vindos ao mural da turma!"},
]
proximo_id = 2


class NovoRecado(BaseModel):
    nome: str = Field(min_length=2, max_length=30)
    mensagem: str = Field(min_length=2, max_length=140)


@app.get("/")
def inicio():
    return {"mensagem": "API do Mural da Turma no ar"}


@app.get("/recados")
def listar_recados():
    return recados


@app.post("/recados", status_code=201)
def criar_recado(dados: NovoRecado):
    global proximo_id
    recado = {"id": proximo_id, "nome": dados.nome, "mensagem": dados.mensagem}
    proximo_id += 1
    recados.append(recado)
    return recado


@app.delete("/recados/{recado_id}")
def apagar_recado(recado_id: int):
    for recado in recados:
        if recado["id"] == recado_id:
            recados.remove(recado)
            return {"mensagem": f"Recado {recado_id} apagado"}
    raise HTTPException(status_code=404, detail="Recado não encontrado")
