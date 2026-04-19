import prisma from "../models/prisma.js";

const getAllMovies = async () => {
    const [movies, total] = await Promise.all([
        prisma.movie.findMany(),
        prisma.movie.count(),
    ]);
    return { data: movies, total };
};

const getMovieById = async (id) => {
    const movie = await prisma.movie.findUnique({ where: { id } });
    if (!movie) {
        const error = new Error("Movie not found");
        error.statusCode = 404;
        throw error;
    }
    return { data: movie };
};

const createMovie = async (movieData) => {
    const movie = await prisma.movie.create({
        data: {
            title: movieData.title,
            description: movieData.description || null,
            releaseYear: parseInt(movieData.releaseYear),
            genre: movieData.genre,
            director: movieData.director,
            rating: movieData.rating !== undefined ? parseFloat(movieData.rating) : 0,
        },
    });
    return { data: movie };
};

const updateMovie = async (id, movieData) => {
    const movie = await prisma.movie.update({
        where: { id },
        data: {
            ...(movieData.title !== undefined && { title: movieData.title }),
            ...(movieData.description !== undefined && { description: movieData.description }),
            ...(movieData.releaseYear !== undefined && { releaseYear: parseInt(movieData.releaseYear) }),
            ...(movieData.genre !== undefined && { genre: movieData.genre }),
            ...(movieData.director !== undefined && { director: movieData.director }),
            ...(movieData.rating !== undefined && { rating: parseFloat(movieData.rating) }),
        },
    });
    return { data: movie };
};

const deleteMovie = async (id) => {
    return prisma.movie.delete({ where: { id } });
};

const searchMovies = async ({ title, genre }) => {
    const movies = await prisma.movie.findMany({
        where: {
            ...(title && { title: { contains: title, mode: "insensitive" } }),
            ...(genre && { genre: { contains: genre, mode: "insensitive" } }),
        },
    });
    return { data: movies, total: movies.length };
};

export { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie, searchMovies };
