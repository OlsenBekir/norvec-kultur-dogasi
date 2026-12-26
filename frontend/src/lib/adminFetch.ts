export async function adminFetch(url: string, options: RequestInit = {}) {
  let sifre = sessionStorage.getItem("adminToken");
  if (!sifre) {
    sifre = window.prompt("Admin şifresi:")?.trim() || "";
    sessionStorage.setItem("adminToken", sifre);
  }

  const res = await fetch(url, {
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${sifre}` },
  });

  if (res.status === 401) {
    sessionStorage.removeItem("adminToken");
    throw new Error("Şifre yanlış. Sayfayı yenileyip tekrar dene.");
  }
  return res;
}
