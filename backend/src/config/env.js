export function getServerConfig() {
  const parsedPort = Number.parseInt(process.env.PORT ?? "4000", 10);

  return {
    port: Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : 4000,
  };
}