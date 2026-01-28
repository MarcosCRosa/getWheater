# GetWeather 🌤️

Uma aplicação web simples para consultar a temperatura de qualquer cidade do mundo usando a **API Open-Meteo** (gratuita, sem necessidade de API Key).

## 🔒 Configuração com Variáveis de Ambiente

### 1. Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Abra o arquivo `.env` e adicione suas chaves de API:

```env
UNSPLASH_ACCESS_KEY=sua_chave_aqui
GEOCODING_API=https://geocoding-api.open-meteo.com/v1/search
WEATHER_API=https://api.open-meteo.com/v1/forecast
UNSPLASH_API=https://api.unsplash.com/search/photos
```

### 2. Obter Chaves de API

**Unsplash API:**
1. Acesse https://unsplash.com/oauth/applications
2. Crie uma nova aplicação
3. Copie a chave de acesso

**Open-Meteo API:**
- Gratuita! Sem chave necessária (APIs já incluídas no `.env.example`)

### 3. Executar Localmente

Como a aplicação lê arquivos `.env`, você precisa servir através de um servidor local:

**Opção 1: Python (recomendado)**
```bash
python -m http.server 8000
```

**Opção 2: Node.js (com http-server)**
```bash
npx http-server
```

Acesse: http://localhost:8000

## ⚠️ Segurança

**Importante!** As chaves de API estarão visíveis no navegador (client-side). Para aplicações em produção com dados sensíveis:

1. **Crie um Backend** - Faça as requisições no servidor, não no cliente
2. **Use Proxy/CORS** - Configure um proxy que esconda as chaves
3. **Implemente Rate Limiting** - Proteja contra abuso de API

### O que NÃO fazer:

❌ Commitar o arquivo `.env` (está no `.gitignore`)
❌ Expor chaves em código público
❌ Usar chaves de desenvolvimento em produção

### Boas Práticas:

✅ Manter `.env` local apenas
✅ Usar `.env.example` como template
✅ Rodar em servidor local para desenvolvimento
✅ Implementar backend para produção

## 📋 Descrição

## 🚀 Recursos

- ✅ Busca de temperatura por nome de cidade
- ✅ Exibição de informações detalhadas do clima (temperatura, umidade, vento, etc)
- ✅ **Imagens das cidades via Unsplash** (visual atraente)
- ✅ Interface limpa e responsiva
- ✅ Tratamento de erros robusto
- ✅ **Sem necessidade de API Key para clima** (Open-Meteo é gratuito)
- ✅ Suporte a acentuação (São Paulo, Brasília, etc)
- ✅ Modo console para testes

## 📦 Instalação

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexão com a internet

### Passos de Instalação

1. **Clone ou baixe o projeto:**
   ```bash
   git clone <seu-repositorio>
   cd getWheater
   ```

2. **Abra a aplicação:**
   - Abra o arquivo `index.html` diretamente no navegador
   - Ou use um servidor local:
   ```bash
   # Usando Python 3
   python -m http.server 8000
   
   # Usando Node.js
   npx http-server
   
   # Usando Live Server no VSCode
   Clique com botão direito em index.html → Open with Live Server
   ```
   - Acesse `http://localhost:8000` (ou a porta indicada)

**Pronto! Nenhuma configuração adicional necessária.** ✅

## 💻 Como Utilizar

### Uso na Interface Web

1. **Digite o nome da cidade** no campo de entrada
2. **Pressione Enter** ou clique no botão "Buscar"
3. **Visualize os dados da temperatura** exibidos na página

### Informações Exibidas

- 🌡️ Temperatura atual (em Celsius)
- 💧 Umidade relativa (%)
- 💨 Velocidade do vento (km/h)
- ☁️ Condição do clima (céu limpo, nublado, chuva, etc)
- 🌍 Fuso horário da cidade
- 🖼️ **Imagem da cidade** (via Unsplash)

### Exemplo de Uso na Interface

```
1. Abra index.html no navegador
2. Digite "São Paulo" no campo de entrada
3. Pressione Enter ou clique em "Buscar"
4. Veja os dados da temperatura aparecerem
```

## 📝 Exemplos de Uso

### Exemplo 1: Usar no Console do Navegador

```javascript
// Abra o DevTools (F12) → Console

// Buscar temperatura de São Paulo
await buscarTemperatura('São Paulo');

// Saída esperada no console:
// URL Geocoding: https://geocoding-api.open-meteo.com/v1/search?name=s%C3%A3o%20paulo...
// Encontrado: {latitude: -23.5505, longitude: -46.6333, name: "São Paulo", country: "Brasil"}
// URL Weather: https://api.open-meteo.com/v1/forecast?latitude=-23.5505...
// Temperatura obtida: {temperatura: 28.5, umidade: 65, velocidadeVento: 4.1, codigoClima: 0, timezone: "America/Sao_Paulo"}
// Local: São Paulo, Brasil
// Temperatura: 28.5°C
// Umidade: 65%
// Velocidade do Vento: 4.1 km/h
// Condição: Céu limpo
```

### Exemplo 2: Buscar várias cidades

```javascript
await buscarTemperatura('São Paulo');
await buscarTemperatura('Rio de Janeiro');
await buscarTemperatura('Brasília');
```

### Exemplo 3: Obter apenas coordenadas

```javascript
const coords = await obterCoordenadas('São Paulo');
console.log(coords);
// {latitude: -23.5505, longitude: -46.6333, name: "São Paulo", country: "Brasil"}
```

### Exemplo 4: Obter apenas dados meteorológicos

```javascript
const dados = await obterTemperatura(-23.5505, -46.6333);
console.log(dados);
// {temperatura: 28.5, umidade: 65, velocidadeVento: 4.1, codigoClima: 0, timezone: "America/Sao_Paulo"}
```

### Exemplo 5: Tratamento de erros

```javascript
// Cidade não encontrada
await buscarTemperatura('CidadeInexistente');
// Erro: Cidade "CidadeInexistente" não encontrada.

// Campo vazio
await buscarTemperatura('');
// Erro: Digite o nome de uma cidade.
```

## 🔌 API Externa - Open-Meteo

### Características

- ✅ Totalmente gratuita
- ✅ Sem limite de requisições (limite de 10.000/dia para uso responsável)
- ✅ Sem necessidade de autenticação
- ✅ Dados precisos em tempo real
- ✅ Documentação completa

### 3. Unsplash API - Imagens das Cidades

**Características:**
- ✅ Imagens de alta qualidade
- ✅ 50 requisições/hora (plano gratuito)
- ✅ Orientação landscape automática
- ✅ Fallback caso não encontre imagem

**Endpoint:**
```
GET https://api.unsplash.com/search/photos
Parâmetros:
  - query: Nome da cidade + "city"
  - client_id: Sua Access Key do Unsplash
  - per_page: 1 (uma imagem apenas)
  - orientation: landscape
```

### Endpoints Utilizados

**1. Geocoding API** - Busca coordenadas de uma cidade
```
GET https://geocoding-api.open-meteo.com/v1/search
Parâmetros:
  - name: Nome da cidade
  - count: Número de resultados
  - language: Idioma da resposta (pt = português)
  - format: Formato da resposta (json)
```

**2. Weather API** - Busca dados meteorológicos
```
GET https://api.open-meteo.com/v1/forecast
Parâmetros:
  - latitude: Latitude da localização
  - longitude: Longitude da localização
  - current: Dados atuais desejados
  - timezone: Fuso horário automático
```

### Resposta Geocoding

```json
{
  "results": [
    {
      "id": 3448439,
      "name": "São Paulo",
      "latitude": -23.5505,
      "longitude": -46.6333,
      "country": "Brasil",
      "admin1": "São Paulo",
      "timezone": "America/Sao_Paulo"
    }
  ]
}
```

### Resposta Weather

```json
{
  "latitude": -23.5505,
  "longitude": -46.6333,
  "current": {
    "temperature_2m": 28.5,
    "relative_humidity_2m": 65,
    "weather_code": 0,
    "wind_speed_10m": 4.1
  },
  "timezone": "America/Sao_Paulo"
}
```

## ⚠️ Tratamento de Erros

A aplicação implementa tratamento completo de erros:

### 1. **Cidade não encontrada**
```
❌ Erro: Cidade "..." não encontrada.
```
**Solução:** Verifique a digitação do nome da cidade

### 2. **Campo vazio**
```
❌ Erro: Digite o nome de uma cidade.
```
**Solução:** Preencha o campo de entrada

### 3. **Erro de conexão (503)**
```
❌ Erro HTTP: 503
```
**Solução:** Verifique sua conexão com a internet ou tente novamente mais tarde

### 4. **Limite de requisições (429)**
```
❌ Erro HTTP: 429
```
**Solução:** Aguarde alguns minutos antes de fazer novas buscas

### 5. **Erros genéricos**
```
❌ Erro: Erro ao buscar ...
```
**Solução:** Verifique o console (F12) para mais detalhes

## 📁 Estrutura de Pastas

```
getWheater/
├── index.html              # Página principal da aplicação
├── README.md              # Documentação (este arquivo)
├── .gitignore             # Arquivos a ignorar no Git
├── src/
│   ├── css/
│   │   └── style.css      # Estilos da aplicação
│   └── js/
│       └── app.js         # Lógica principal e requisições das APIs
├── assets/                # Pasta para imagens e ícones (opcional)
└── docs/
    └── DOCSTRINGS.md      # Documentação detalhada das funções
```

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
|-----------|-----------|
| **HTML5** | Estrutura semântica da página |
| **CSS3** | Estilos, flexbox e responsividade |
| **JavaScript (ES6+)** | Lógica da aplicação, async/await |
| **Fetch API** | Requisições HTTP assíncronas |
| **Open-Meteo API** | API gratuita de geolocalização e clima |

## 🔐 Segurança e Boas Práticas

- ✅ Validação de entrada (não vazio, sem XSS)
- ✅ Tratamento de erros em todas as requisições
- ✅ Sem armazenamento de dados sensíveis
- ✅ Sem dependências externas (vanilla JavaScript)
- ✅ Sem API Keys necessárias

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- Desktop (1920x1080 e superiores)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🐛 Resolvendo Problemas Comuns

### Problema: Nada aparece quando busco
- Abra o console (F12 → Console)
- Procure por mensagens de erro
- Verifique a conexão com a internet
- Tente um nome de cidade diferente

### Problema: "Cidade não encontrada" para cidades válidas
- Tente o nome em inglês
- Verifique a digitação
- Tente sem acentuação

### Problema: Erro de CORS
- Use um servidor local em vez de abrir o arquivo diretamente
- Se o erro persiste, é um problema da API

### Problema: Dados aparecem no console mas não na interface
- Verifique se o `index.html` está aberto
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Recarregue a página (Ctrl+F5)

## 📞 Recursos Úteis

- [Open-Meteo Documentação Oficial](https://open-meteo.com/)
- [Códigos WMO de Clima](https://www.weatherapi.com/docs/)
- [MDN - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN - Async/Await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)

## 📄 Licença

Este projeto é de código aberto e livre para uso pessoal e educacional.

## ✨ Melhorias Futuras

- [ ] Armazenar histórico de buscas (localStorage)
- [ ] Previsão do tempo para 7 dias
- [ ] Geolocalização automática
- [ ] Múltiplas cidades favoritas
- [ ] Modo escuro
- [ ] Suporte a múltiplos idiomas
- [ ] PWA (Progressive Web App)
- [ ] Gráficos de temperatura histórica

---

**Desenvolvido com ❤️ para consultar o clima em qualquer lugar do mundo**

**API usada:** [Open-Meteo](https://open-meteo.com/) (Gratuita, sem API Key)
