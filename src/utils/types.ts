export type Movie = {
    id: number;
    title: string;
    year: number;
    rating: number;
    duration: string;
    genre: string[];
    image: string;
    banner: string;
    description: string;
}
export type MovieListProps={
    Movies:Movie[]
}
export type MovieProps={
    Movie:Movie
}