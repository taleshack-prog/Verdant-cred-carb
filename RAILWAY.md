# Railway: configuração no painel

Desde 01/12/2026 a Railway não lê mais `railway.json` / `railway.toml` (Config as Code).
A configuração de deploy deste repositório vive nas **Settings de cada serviço no painel da Railway**.
Este arquivo só registra os valores, para não se perderem junto com o arquivo removido.
Se mudar algo no painel, atualize esta tabela.

| Serviço | Root Directory | Builder | Build Command | Start Command | Restart |
|---|---|---|---|---|---|
| backend | `/backend` | Nixpacks/Railpack **ou** Dockerfile | `npm install && npm run build` | `node dist/main` | On Failure, 3 tentativas |
| adapter | `/adapter` | Nixpacks/Railpack **ou** Dockerfile | — | `uvicorn main:app --host 0.0.0.0 --port $PORT` | On Failure |

Atenção: as duas pastas têm `Dockerfile`. Sem o arquivo de config, a Railway tende a usar o Dockerfile
quando ele existe na Root Directory. Os dois Dockerfiles funcionam: o do backend roda `node dist/main`
(lê `PORT`), e o do adapter agora usa `${PORT:-8001}`.
