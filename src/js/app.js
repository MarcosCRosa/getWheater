const GEOCODING_API = Config.GEOCODING_API;
const WEATHER_API = Config.WEATHER_API;
const UNSPLASH_API = Config.UNSPLASH_API;
const UNSPLASH_ACCESS_KEY = Config.UNSPLASH_ACCESS_KEY;

// Configuração do cache (10 minutos em milissegundos)
const CACHE_DURATION = 10 * 60 * 1000;

/**
 * Gerenciador de Cache
 */
const CacheManager = {
  /**
   * Salva dados no cache
   * @param {string} key - Chave do cache
   * @param {any} data - Dados a serem salvos
   */
  set(key, data) {
    try {
      const cacheItem = {
        data: data,
        timestamp: Date.now()
      };
      localStorage.setItem(`weather_cache_${key}`, JSON.stringify(cacheItem));
      console.log(`✅ Cache salvo: ${key}`);
    } catch (erro) {
      console.warn('Erro ao salvar cache:', erro);
    }
  },

  /**
   * Recupera dados do cache se ainda válidos
   * @param {string} key - Chave do cache
   * @returns {any|null} Dados do cache ou null se expirado
   */
  get(key) {
    try {
      const cacheString = localStorage.getItem(`weather_cache_${key}`);
      if (!cacheString) {
        return null;
      }

      const cacheItem = JSON.parse(cacheString);
      const agora = Date.now();
      const tempoDecorrido = agora - cacheItem.timestamp;

      if (tempoDecorrido < CACHE_DURATION) {
        const tempoRestante = Math.round((CACHE_DURATION - tempoDecorrido) / 1000);
        console.log(`🔄 Cache encontrado: ${key} (válido por mais ${tempoRestante}s)`);
        return cacheItem.data;
      } else {
        console.log(`⏰ Cache expirado: ${key}`);
        this.remove(key);
        return null;
      }
    } catch (erro) {
      console.warn('Erro ao ler cache:', erro);
      return null;
    }
  },

  /**
   * Remove item do cache
   * @param {string} key - Chave do cache
   */
  remove(key) {
    try {
      localStorage.removeItem(`weather_cache_${key}`);
    } catch (erro) {
      console.warn('Erro ao remover cache:', erro);
    }
  },

  /**
   * Limpa todo o cache da aplicação
   */
  clearAll() {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith('weather_cache_')) {
          localStorage.removeItem(key);
        }
      });
      console.log('🗑️ Cache limpo completamente');
    } catch (erro) {
      console.warn('Erro ao limpar cache:', erro);
    }
  }
};

/**
 * Busca e exibe dados climáticos de uma cidade
 * @async
 * @param {string} cidade - Nome da cidade
 * @returns {Promise<void>}
 */
async function buscarTemperatura(cidade) {
  try {
    if (!cidade || cidade.trim() === '') {
      console.error('Erro: Digite o nome de uma cidade.');
      return;
    }

    const coordenadas = await obterCoordenadas(cidade);
    
    if (!coordenadas) {
      console.error(`Erro: Cidade "${cidade}" não encontrada.`);
      return;
    }

    const { latitude, longitude, name, country } = coordenadas;
    const temperatura = await obterTemperatura(latitude, longitude);
    exibirResultados(name, country, temperatura);

  } catch (erro) {
    console.error(`Erro: ${erro.message}`);
  }
}

/**
 * Busca coordenadas geográficas de uma cidade
 * @param {string} cidade - Nome da cidade
 * @returns {Promise<{latitude: number, longitude: number, name: string, country: string} | null>}
 * @throws {Error} Erro ao conectar na API
 */
async function obterCoordenadas(cidade) {
  try {
    // Verificar cache primeiro
    const cacheKey = `coords_${cidade.toLowerCase()}`;
    const dadosCache = CacheManager.get(cacheKey);
    
    if (dadosCache) {
      return dadosCache;
    }

    const url = `${GEOCODING_API}?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`;
    const resposta = await fetch(url);
    
    if (!resposta.ok) {
      throw new Error('Não foi possível conectar ao serviço de geocodificação.');
    }

    const dados = await resposta.json();

    if (!dados.results || dados.results.length === 0) {
      return null;
    }

    const resultado = dados.results[0];
    
    // 🔒 SEGURANÇA: Validar dados recebidos
    if (!resultado.latitude || !resultado.longitude || !resultado.name) {
      throw new Error('Dados inválidos recebidos da API.');
    }
    
    const coordenadas = {
      latitude: resultado.latitude,
      longitude: resultado.longitude,
      name: resultado.name,
      country: resultado.country || 'Desconhecido'
    };
    
    // Salvar no cache
    CacheManager.set(cacheKey, coordenadas);
    
    return coordenadas;

  } catch (erro) {
    // 🔒 SEGURANÇA: Não expor detalhes técnicos
    console.error('Erro ao buscar coordenadas:', erro);
    throw new Error('Não foi possível buscar a cidade. Tente novamente.');
  }
}

/**
 * Busca dados meteorológicos de uma localização
 * @param {number} latitude - Latitude (-90 a 90)
 * @param {number} longitude - Longitude (-180 a 180)
 * @returns {Promise<{temperatura: number, umidade: number, velocidadeVento: number, codigoClima: number, timezone: string}>}
 * @throws {Error} Erro ao conectar na API
 */
async function obterTemperatura(latitude, longitude) {
  try {
    // Verificar cache primeiro
    const cacheKey = `weather_${latitude}_${longitude}`;
    const dadosCache = CacheManager.get(cacheKey);
    
    if (dadosCache) {
      return dadosCache;
    }

    const url = `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
    console.log('URL Weather:', url);
    const resposta = await fetch(url);
    
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const dados = await resposta.json();
    const temperatura = {
      temperatura: dados.current.temperature_2m,
      umidade: dados.current.relative_humidity_2m,
      velocidadeVento: dados.current.wind_speed_10m,
      codigoClima: dados.current.weather_code,
      timezone: dados.timezone
    };
    
    // Salvar no cache
    CacheManager.set(cacheKey, temperatura);
    
    console.log('Temperatura obtida:', temperatura);
    return temperatura;

  } catch (erro) {
    throw new Error(`Erro ao buscar temperatura: ${erro.message}`);
  }
}

/**
 * Exibe resultados formatados no console
 * @param {string} cidade - Nome da cidade
 * @param {string} pais - Nome do país
 * @param {Object} dados - Dados meteorológicos
 * @returns {void}
 */
function exibirResultados(cidade, pais, dados) {
  const condicao = obterCondicaoClima(dados.codigoClima);
  console.log(`Local: ${cidade}, ${pais}`);
  console.log(`Temperatura: ${dados.temperatura}°C`);
  console.log(`Umidade: ${dados.umidade}%`);
  console.log(`Velocidade do Vento: ${dados.velocidadeVento} km/h`);
  console.log(`Condição: ${condicao}`);
}

/**
 * Converte código WMO para descrição de clima
 * @param {number} codigo - Código WMO (0-99)
 * @returns {string} Descrição do clima
 */
function obterCondicaoClima(codigo) {
  const condicoes = {
    0: 'Céu limpo',
    1: 'Céu principalmente limpo',
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Nevoeiro',
    48: 'Nevoeiro com geada depositada',
    51: 'Garoa leve',
    53: 'Garoa moderada',
    55: 'Garoa densa',
    56: 'Garoa congelante leve',
    57: 'Garoa congelante densa',
    61: 'Chuva leve',
    63: 'Chuva moderada',
    65: 'Chuva forte',
    66: 'Chuva congelante leve',
    67: 'Chuva congelante forte',
    71: 'Neve leve',
    73: 'Neve moderada',
    75: 'Neve forte',
    77: 'Grãos de neve',
    80: 'Pancadas de chuva leve',
    81: 'Pancadas de chuva moderada',
    82: 'Pancadas de chuva forte',
    85: 'Pancadas de neve leve',
    86: 'Pancadas de neve forte',
    95: 'Tempestade',
    96: 'Tempestade com granizo',
    99: 'Tempestade com granizo forte'
  };

  return condicoes[codigo] || 'Condição desconhecida';
}

/**
 * Busca imagem da cidade no Unsplash
 * @param {string} cidade - Nome da cidade
 * @returns {Promise<string|null>} URL da imagem ou null
 */
async function obterImagemCidade(cidade) {
  try {
    // Verificar cache primeiro
    const cacheKey = `image_${cidade.toLowerCase()}`;
    const dadosCache = CacheManager.get(cacheKey);
    
    if (dadosCache) {
      return dadosCache;
    }

    const url = `${UNSPLASH_API}?query=${encodeURIComponent(cidade + ' city')}&client_id=${UNSPLASH_ACCESS_KEY}&per_page=1&orientation=landscape`;
    console.log('URL Unsplash:', url);
    
    const resposta = await fetch(url);
    
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const dados = await resposta.json();
    
    if (dados.results && dados.results.length > 0) {
      // ⚡ OTIMIZAÇÃO: Usar imagem 'small' (400px) para carregar mais rápido
      // Opções: raw, full, regular (1080px), small (400px), thumb (200px)
      const imagemUrl = dados.results[0].urls.small;
      
      // Salvar no cache
      CacheManager.set(cacheKey, imagemUrl);
      
      console.log('Imagem encontrada:', imagemUrl);
      return imagemUrl;
    }
    
    return null;
  } catch (erro) {
    console.error('Erro ao buscar imagem:', erro.message);
    return null;
  }
}

