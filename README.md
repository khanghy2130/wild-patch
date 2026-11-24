# Wild Patch

## Development with Docker

Start the Vite development server:

```sh
docker compose up --build
```

Open [http://localhost:5173](http://localhost:5173). Source files are mounted
into the container for live reload. Stop the server with `Ctrl+C`; run
`docker compose down` to remove the container.

## Development with VS Code

Use **Dev Containers: Reopen in Container** to open this project in VS Code.
The container includes Git, and the GitHub Copilot and Copilot Chat extensions
are installed in the container. Rebuild the dev container after changing its
configuration or Dockerfile.
