/**
 * Carregador de Variáveis de Ambiente
 * Lê as variáveis do arquivo .env via fetch
 */
const Config = {
  GEOCODING_API: 'https://geocoding-api.open-meteo.com/v1/search',
  WEATHER_API: 'https://api.open-meteo.com/v1/forecast',
  UNSPLASH_API: 'https://api.unsplash.com/search/photos',
  UNSPLASH_ACCESS_KEY: '',

  /**
   * Carrega configurações do arquivo .env
   * @returns {Promise<void>}
   */
  async load() {
    try {
      // Tentar carregar .env como arquivo
      const response = await fetch('.env');
      if (!response.ok) throw new Error('Arquivo .env não encontrado');
      
      const envText = await response.text();
      const lines = envText.split('\n');

      lines.forEach(line => {
        // Ignorar comentários e linhas vazias
        if (line.startsWith('#') || line.trim() === '') return;

        const [key, ...valueParts] = line.split('=');
        const value = valueParts.join('=').trim();

        if (key.trim() in this) {
          this[key.trim()] = value;
          console.log(`✅ Variável carregada: ${key.trim()}`);
        }
      });

      console.log('🔒 Configurações carregadas com sucesso!');
    } catch (erro) {
      console.warn('⚠️ Erro ao carregar .env:', erro.message);
      console.warn('Usando valores padrão...');
    }
  }
};

// Auto-carregar configurações ao iniciar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => Config.load());
} else {
  Config.load();
}
