const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Prisma unique constraint violation
    if (err.code === "P2002") {
        return res.status(409).json({ message: "A record with this value already exists." });
    }

    // Prisma record not found
    if (err.code === "P2025") {
        return res.status(404).json({ message: "Record not found." });
    }

    // Custom statusCode on error
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({ message: err.message || "Internal Server Error" });
};

export default errorHandler;
