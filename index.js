const express = require('express');
const Sentiment = require('sentiment');
const path = require('path');
const { exec } = require('child_process');

const app = express();
const sentiment = new Sentiment();

const extras = {
  // Positivas
  "feliz": 3, "alegre": 2, "ótimo": 4, "excelente": 5, "bom": 2,
  "maravilhoso": 4, "fantástico": 4, "incrível": 3, "satisfeito": 2, "positivo": 2,
  // Negativas
  "triste": -3, "ruim": -2, "péssimo": -4, "horrível": -5, "detestável": -4,
  "chateado": -2, "decepcionado": -3, "negativo": -2, "insuportável": -4, "frustrado": -3
};

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/analisar', (req, res) => {
  const frase = req.body.frase;

  // Análise local com dicionário personalizado
  const resultadoLocal = sentiment.analyze(frase, { extras });
  const polaridade = resultadoLocal.score;
  let sentimentoLocal;
  if (polaridade > 0) sentimentoLocal = 'Positivo';
  else if (polaridade < 0) sentimentoLocal = 'Negativo';
  else sentimentoLocal = 'Neutro';

  // Chamada ao script Python com IA treinada
  exec(`python sentimento.py "${frase}"`, (err, stdout, stderr) => {
    if (err) return res.status(500).send({ erro: 'Erro ao executar IA', detalhe: stderr });

    try {
      const resultadoIA = JSON.parse(stdout);
      const mapaSentimento = {
        '1 star': 'Negativo',
        '2 stars': 'Negativo',
        '3 stars': 'Neutro',
        '4 stars': 'Positivo',
        '5 stars': 'Positivo'
      };
      const sentimentoTraduzido = mapaSentimento[resultadoIA.label] || 'Desconhecido';

      res.json({
        frase,
        analiseLocal: {
          sentimento: sentimentoLocal,
          polaridade
        },
        analiseIA: {
          sentimento: sentimentoTraduzido,
          confianca: resultadoIA.score,
          original: resultadoIA.label
        }
      });
    } catch (e) {
      res.status(500).send({ erro: 'Erro ao interpretar resposta da IA', bruto: stdout });
    }
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
