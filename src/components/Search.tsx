
interface SearchProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;

}

function Search({ searchTerm, setSearchTerm }: SearchProps) {
    return (
        <div className="search">
            <div>
                <img src="search.png" alt="search" />
                <input type="text"
                    placeholder="I wish your mom here!"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
    )
}

export default Search