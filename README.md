# Mural da Turma

Sistema pequeno para treinar o **deploy**: uma API em FastAPI e um site em HTML/CSS/JS.
Os alunos deixam recados que aparecem na tela.

## Estrutura

```
mural-da-turma/
├── api/
│   ├── main.py            # a API (GET, POST e DELETE de recados)
│   └── requirements.txt   # bibliotecas que o servidor precisa instalar
├── frontend/
│   ├── index.html
│   ├── css/style.css
│   └── js/
│       ├── config.js      # endereço da API (é o que muda no deploy)
│       └── mural.js
└── .gitignore
```

## Personalize o rodapé

Abra `frontend/index.html`, vá até o trecho `<footer>` no final e troque `SEU NOME` pelo seu nome e `SEU-USUARIO` pelo seu usuário do GitHub. Depois de publicar, o seu nome aparece no site de todo mundo que abrir o link.

## Testar no seu computador

1. Ligar a API:
   ```
   cd api
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```
   Abra http://127.0.0.1:8000/docs para ver o Swagger.
2. Abrir o site: clique com o botão direito em `frontend/index.html` e escolha **Open with Live Server**.
3. Envie um recado e veja ele aparecer.

## Subir para o GitHub

Crie um repositório novo e vazio no GitHub (sem README) e, na pasta `mural-da-turma`:

```
git init
git add .
git commit -m "Mural da Turma"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/mural-da-turma.git
git push -u origin main
```

## Publicar na Render

**API (Web Service)**

| Campo | Valor |
|---|---|
| Root Directory | `api` |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn main:app --host 0.0.0.0 --port $PORT` |
| Instance Type | Free |

**Site (Static Site)**

| Campo | Valor |
|---|---|
| Build Command | (em branco) |
| Publish Directory | `frontend` |

Antes de publicar o site, troque o endereço em `frontend/js/config.js` pelo da sua API
(sem barra no final), e envie com `git add .`, `git commit` e `git push`.

## Observações

- Os recados ficam em uma lista na memória da API. Quando a API reinicia ou volta de uma parada, eles somem. É o mesmo problema do banco temporário visto na aula.
- No plano gratuito a API "dorme" após 15 minutos sem visitas; a primeira visita depois disso demora cerca de 1 minuto.
