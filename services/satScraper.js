const axios = require('axios');
const cheerio = require('cheerio');

const SAT_CONSULTAR_URL = 'https://consultarfc.sat.gob.mx/ConsultarRFC/';

async function validarRFC(rfc) {
  try {
    const response = await axios.get(SAT_CONSULTAR_URL, {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });

    const $ = cheerio.load(response.data);
    const actionUrl = $('form').attr('action');
    const baseUrl = actionUrl
      ? new URL(actionUrl, SAT_CONSULTAR_URL).href
      : SAT_CONSULTAR_URL;

    const formData = new URLSearchParams();
    formData.append('rfc', rfc);
    formData.append('consulta', 'Consultar');

    const result = await axios.post(baseUrl, formData.toString(), {
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    const $r = cheerio.load(result.data);
    const texto = $r('body').text().toLowerCase();

    if (texto.includes('no encontrado') || texto.includes('no existe') || texto.includes('no válido')) {
      return { valido: false, mensaje: 'RFC no encontrado o no válido en el SAT' };
    }

    if (texto.includes('captcha') || texto.includes('captcha')) {
      return { valido: null, mensaje: 'El SAT solicitó resolver un captcha. No se pudo validar automáticamente.' };
    }

    return { valido: true, mensaje: 'RFC válido en el SAT' };
  } catch (error) {
    return {
      valido: null,
      mensaje: `Error de conexión con el SAT: ${error.message}`,
    };
  }
}

module.exports = { validarRFC };
