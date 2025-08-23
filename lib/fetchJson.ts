export default async function fetchJson<T = any>(url: string, options?: RequestInit): Promise<T> { // Changed return type to Promise<T>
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

  // Si la réponse est vide (204 No Content par ex.), on peut retourner un objet vide ou gérer autrement
  if (res.status === 204) {
    console.log(`[v0] ✅ Réponse vide (204) - retour d'un objet vide`)
    return {} as T; // Retourner un objet vide du type attendu
  }

  const text = await res.text()
  console.log(
    `[v0] 📄 Réponse brute (${text.length} chars):`,
    text.substring(0, 200) + (text.length > 200 ? "..." : ""),
  )

  // Si la réponse n'est pas OK, on lève une erreur avec le contenu de la réponse
  if (!res.ok) {
    console.error(`[v0] ❌ Réponse non-OK (${res.status}) pour ${url}`)
    // Essayer de parser le JSON même pour les erreurs, car l'API peut renvoyer des détails
    try {
      const errorJson = JSON.parse(text);
      // Lancer une erreur qui inclut les détails de l'API
      throw new Error(errorJson.error || `HTTP error! status: ${res.status}`);
    } catch (e) {
      // Si le corps de l'erreur n'est pas du JSON, lancer une erreur avec le texte brut
      throw new Error(`HTTP error! status: ${res.status}, body: ${text.substring(0, 100)}...`);
    }
  }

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