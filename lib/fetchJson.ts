export async function fetchJson<T = any>(url: string, options?: RequestInit): Promise<T | null> {
  console.log(`[v0] 🚀 Requête vers: ${url}`)

  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  })

  console.log(`[v0] 📡 Status: ${res.status} ${res.statusText}`)
  console.log(`[v0] 📋 Content-Type: ${res.headers.get("content-type")}`)

  // Si la réponse est vide (204 No Content par ex.)
  if (res.status === 204) {
    console.log(`[v0] ✅ Réponse vide (204) - retour null`)
    return null
  }

  const text = await res.text()
  console.log(
    `[v0] 📄 Réponse brute (${text.length} chars):`,
    text.substring(0, 200) + (text.length > 200 ? "..." : ""),
  )

  try {
    const parsed = JSON.parse(text) as T
    console.log(`[v0] ✅ JSON parsé avec succès`)
    return parsed
  } catch (err) {
    console.error(`[v0] ❌ Erreur JSON.parse pour ${url}`)
    console.error(`[v0] ➡️ Réponse brute complète:`, text)
    console.error(`[v0] ➡️ Content-Type reçu:`, res.headers.get("content-type"))
    console.error(`[v0] ➡️ Status:`, res.status, res.statusText)

    throw new Error(
      `La réponse reçue n'est pas un JSON valide depuis ${url}. Status: ${res.status}. Content-Type: ${res.headers.get("content-type")}. Réponse: ${text.substring(0, 100)}...`,
    )
  }
}

// Wrapper spécialisé pour les appels Supabase
export async function fetchSupabase<T = any>(endpoint: string, options?: RequestInit): Promise<T | null> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Variables d'environnement Supabase manquantes")
  }

  return fetchJson<T>(`${supabaseUrl}/rest/v1/${endpoint}`, {
    ...options,
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      ...(options?.headers || {}),
    },
  })
}
