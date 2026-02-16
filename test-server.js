// Quick test to verify Next.js can start
const { spawn } = require('child_process');

console.log('Starting Next.js server...');
console.log('Environment: NEXT_PRIVATE_SKIP_TURBO=1');

const child = spawn('next', ['dev'], {
  env: { ...process.env, NEXT_PRIVATE_SKIP_TURBO: '1' },
  stdio: 'inherit',
  shell: true
});

child.on('error', (error) => {
  console.error('Error starting server:', error);
});

child.on('exit', (code) => {
  console.log(`Server exited with code ${code}`);
});
