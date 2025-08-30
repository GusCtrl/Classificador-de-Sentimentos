Classificador de Sentimentos com IA (Node.js + Python)

Este projeto é uma aplicação web que analisa frases em português e identifica o sentimento — positivo, negativo ou neutro — usando duas abordagens:

- Análise local com dicionário personalizado em Node.js
- IA treinada com modelo da Hugging Face via script Python

---

Funcionalidades

- Interface web simples e responsiva
- Classificação de sentimento com pontuação
- Integração entre Node.js e Python
- Suporte a frases em português
- Retorno com confiança e interpretação intuitiva

---

Tecnologias Utilizadas

- Node.js + Express
- Python + Transformers (Hugging Face)
- HTML + CSS (sem frameworks)
- Comunicação entre linguagens via `child_process`

---

Instalação

 Pré-requisitos

- Node.js instalado
- Python 3 instalado
- Pip com `transformers` e `torch`:

```bash
pip install transformers torch

git clone https://github.com/GusCtrl/classificador-sentimentos
cd classificador-sentimentos

Instale as dependências do Node:
    npm install

Inicie o servidor:
    node index.js

Acesse no navegador:
    http://localhost:3000

Estrutura do Projeto
├── index.js               # Servidor Node.js
├── sentimento.py          # Script Python com IA
├── public/
│   └── index.html         # Interface web
├── package.json
