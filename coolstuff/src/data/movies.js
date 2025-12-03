
const GENRES = ['Action','Adventure','Animation','Comedy','Crime','Drama','Family','Fantasy','History','Horror','Music','Mystery','Romance','Sci-Fi','Sport','Thriller']

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min }

const movies = Array.from({ length: 100 }).map((_, i) => {
  const id = i + 1
  const title = `Movie Title ${id}`
  const year = 1995 + (i % 31)
  const rating = Math.round((6 + ((i * 3) % 30) / 10) * 10) / 10
  const gcount = 1 + (i % 3)
  const genres = Array.from({ length: gcount }).map(() => GENRES[(i + rand(0, GENRES.length - 1)) % GENRES.length])
  const poster = `https://picsum.photos/seed/movie${id}/600/900`
  const description = `This is a short description for ${title}. It is a ${genres.join('/')} film released in ${year} with a rating of ${rating}.` 
  return { id, title, year, rating, genres: Array.from(new Set(genres)), poster, description }
})

export default movies
