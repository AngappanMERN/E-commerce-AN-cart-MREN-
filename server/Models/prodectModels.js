import mongoose from "mongoose"


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        maxlength: [100, "Max length is only 100 characters"],
        required: [true, "Please enter product name"],
        trim: true // Removes extra spaces
    },
    price: {
        type: Number,
        default: 0.0,
    },
    description: {
        type: String,
        default: ""
    },
    ratings: {
        type: String,
        default: 0
    },
    images: [
        {
            image: {
                type: String,
                required: true
            }
        }
    ],
    category: {
        type: String,
        required: [true, "plase enter product category"],
        enum: {
            values: [
                'Electronics',
                'Mobile Phones',
                'Laptops',
                'Headphones',
                'Food',
                'Books',
                'Clothes/Shoes',
                'Accessories',
                'Sports',
                'Outdoor',
                'Home',
                'Beauty/Health'
            ],
            message: "Please select a valid product catagory"
        }
    },
    seller: {
        type: String,
        required: [true, "Plese enter product seller"]
    },
    stock: {
        type: Number,
        required: [true, "plse enter your stock count "],
        max: [20, 'Product Stock cannot exceed 20']
    },
    numOfReviews: {
        type: Number,
        default: 0
    },
    reviews: [
        {
            name: {
                name: String,
                required: true
            },
            rating: {
                type: String,
                required: true
            },
            comment: {
                type: String,
                required: true
            }
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now()
    }
})

let schema = mongoose.model('product', productSchema)

module.exports = schema