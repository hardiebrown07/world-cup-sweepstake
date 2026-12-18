export async function fetchFootball(endpoint: string) {
  const res = await fetch(`https://v3.football.api-sports.io/${endpoint}`, {
    headers: { 'x-apisports-key': process.env.API_FOOTBALL_KEY ?? '' },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`Football API responded ${res.status}`)
  return res.json()
}
