
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { migrar } = await import('./db/migrar')
    await migrar()
  }
}
