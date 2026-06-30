const API_KEY = import.meta.env.VITE_DOG_API_KEY
const BASE_URL = 'https://api.thedogapi.com/v1'

function toDogResult(image) {
  const breed = image.breeds && image.breeds[0]
  return {
    id: image.id,
    imageUrl: image.url,
    breed: breed?.name || 'Unknown breed',
    temperament: breed?.temperament || 'Unknown',
    lifeSpan: breed?.life_span || 'Unknown',
    origin: breed?.origin || 'Unknown',
  }
}

function isBanned(dog, banList) {
  return banList.some(
    (ban) =>
      (ban.type === 'breed' && ban.value === dog.breed) ||
      (ban.type === 'origin' && ban.value === dog.origin),
  )
}

export async function fetchRandomDog(banList, maxAttempts = 25) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const res = await fetch(
      `${BASE_URL}/images/search?has_breeds=true&size=full`,
      { headers: { 'x-api-key': API_KEY } },
    )

    if (!res.ok) {
      throw new Error(`Dog API request failed: ${res.status}`)
    }

    const data = await res.json()
    const image = data[0]

    if (!image || !image.breeds || image.breeds.length === 0) continue

    const dog = toDogResult(image)
    if (!isBanned(dog, banList)) return dog
  }

  throw new Error(
    'Could not find a dog matching your ban list. Try removing a ban.',
  )
}
