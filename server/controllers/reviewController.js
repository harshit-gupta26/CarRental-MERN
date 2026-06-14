import Review from "../models/Review.js";
import Car from "../models/Car.js";

export const addReview = async (req, res) => {
    try {
        const { carId, rating, comment } = req.body;

        const review = await Review.create({
            car: carId,
            user: req.user._id,
            rating,
            comment
        });

        const reviews = await Review.find({ car: carId });

        const avg =
            reviews.reduce((sum, item) => sum + item.rating, 0) /
            reviews.length;

        await Car.findByIdAndUpdate(carId, {
            averageRating: avg.toFixed(1),
            totalReviews: reviews.length
        });

        res.json({
            success: true,
            message: "Review Added",
            review
        });

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        });
    }
};

export const getReviews = async (req, res) => {
    try {

        const reviews = await Review.find({
            car: req.params.carId
        }).populate("user", "name");

        res.json({
            success: true,
            reviews
        });

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        });
    }
};