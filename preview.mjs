import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const page = new URL('./index.html', import.meta.url);
const port = Number(process.env.PORT || 4173);
await readFile(page);
const server = createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method) || !['/', '/index.html'].includes(request.url.split('?')[0])) {
    response.writeHead(404).end();
    return;
  }
  try {
    const html = await readFile(page);
    response.writeHead(200, {'Content-Type':'text/html; charset=utf-8', 'Content-Length':html.length, 'Cache-Control':'no-store'});
    response.end(request.method === 'HEAD' ? undefined : html);
  } catch {
    response.writeHead(500).end('Unable to read the game file.');
  }
});
server.listen(port,'127.0.0.1',()=>console.log('动物园大冒险  http://127.0.0.1:'+port+'/'));
