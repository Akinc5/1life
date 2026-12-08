// Isolate the optional AI transport from view rendering.
export async function checkIntake(messages) {
  if (import.meta.env.VITE_AI_ENABLED !== 'true') return null;
  try {
    const response = await fetch('/api/intake', {
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({messages:messages.slice(-8)}),
      signal:AbortSignal.timeout(15000)
    });
    if (!response.ok) return null;
    const result = await response.json();
    return Array.isArray(result.signals) && typeof result.reply === 'string' && typeof result.ready === 'boolean' ? result : null;
  } catch { return null; }
}
