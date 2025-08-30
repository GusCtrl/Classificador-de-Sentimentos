from transformers import pipeline
import sys
import json

# Carrega o modelo de sentimento em português
sentimento = pipeline("sentiment-analysis", model="nlptown/bert-base-multilingual-uncased-sentiment")

# Recebe a frase via argumento
frase = sys.argv[1]
resultado = sentimento(frase)[0]

# Imprime o resultado para o Node.js capturar
print(json.dumps(resultado))

