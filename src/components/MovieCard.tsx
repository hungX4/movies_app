
interface MovieCardProps {
    movie: {
        title: string,
        vote_average: number,
        poster_path: string,
        release_date: string,
        original_language: string
    }
}

function MovieCard({ movie }: MovieCardProps) {
    return (
        <div className="movie-card">
            <img src={movie.poster_path ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}` : 'No-Poster.svg'} alt="" />
            <div className="mt-4">
                <h3>{movie.title}</h3>
            </div>
            <div className="content">
                <div className="rating">
                    <img src="star.svg" alt="" />
                    <p>{movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
                </div>
                <span>•</span>
                <p className="lang">{movie.original_language}</p>
                <span>•</span>
                <p className="year">{movie.release_date ? movie.release_date.split('-')[0] : "N/A"}</p>
            </div>
        </div>

    )
}

export default MovieCard