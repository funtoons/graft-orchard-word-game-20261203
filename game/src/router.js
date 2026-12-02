// Deterministic screenshot states via ?shot=cover|howto|campaign|complete.
// Without the parameter the game starts normally from level 1 / saved progress.
export function parseShot(search) {
  const params = new URLSearchParams(search || "");
  const shot = params.get("shot");
  return ["cover", "howto", "campaign", "complete"].includes(shot) ? shot : null;
}
