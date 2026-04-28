module.exports = {
  apps: [
    {
      name: "matv-backend",
      cwd: "/root/matv/backend",
      script: "npm",
      args: "run start",
      env: {
        NODE_ENV: "production",
        NODE_OPTIONS: "--max-old-space-size=512",
      },
      max_memory_restart: "512M",
      restart_delay: 5000,
      max_restarts: 10,
    },
    {
      name: "matv-frontend",
      cwd: "/root/matv/frontend",
      script: "npm",
      args: "run start:prod",
      env: {
        NODE_ENV: "production",
        PORT: "3000",
      },
      max_memory_restart: "512M",
      restart_delay: 5000,
      max_restarts: 10,
    },
  ],
};
