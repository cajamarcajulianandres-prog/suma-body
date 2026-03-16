import { createServer } from 'node:http';

const server = createServer((req, res) => {

    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'OPTIONS, POST, GET',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': 2592000,
    }

    // Maneja la petición OPTIONS (preflight)
    if (req.method === 'OPTIONS') {
        res.writeHead(204, headers);
        res.end();
        return;
    }

    res.writeHead(200, headers);

    let body = '';

    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {
    try {
        const datos = JSON.parse(body);
        const num1 = parseFloat(datos.num1);
        const num2 = parseFloat(datos.num2);
        const resultado = num1 + num2;
        let respuesta = { "resultado": resultado }
        let respuestaJson = JSON.stringify(respuesta);
        res.end(respuestaJson);
    } catch(e) {
        res.end(JSON.stringify({ "error": "JSON invalido" }));
    }
});
});

const PORT = process.env.PORT || 3003;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servicio SUMA BODY en 0.0.0.0:${PORT}`);
});