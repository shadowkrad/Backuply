// Chiavi mostrate nella pagina solo come "••••1234": il valore vero resta sul NAS.
const PREFISSO = "••••";

export function maschera(valore: string | undefined | null): string {
  if (!valore) return "";
  return PREFISSO + valore.slice(-4);
}

export function eMascherato(valore: unknown): boolean {
  return typeof valore === "string" && valore.startsWith(PREFISSO);
}

// Valore della sessione: hash della password, cosi' il cookie non contiene la password.
export async function valoreSessione(password: string): Promise<string> {
  const dati = new TextEncoder().encode("backuply-sessione:" + password);
  const hash = await crypto.subtle.digest("SHA-256", dati);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const COOKIE_SESSIONE = "backuply_sessione";
