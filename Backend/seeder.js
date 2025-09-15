const mongosse = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/Users");
const Cart = require("./models/Cart");
const products = require("./data/products");

//Initilise env File
dotenv.config();

//Connect To MongoDB
mongosse.connect(process.env.MONGO_URI);

//Function to seed the data.
const seedData = async () => {
  try {
    //Clear Previous data
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();

    //Create a Default admin User
    const createdUser = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "123456",
      role: "admin",
    });

    //Assign Default User Id to each Product
    const UserID = createdUser._id;
    const sampleProducts = products.map((product) => {
      return { ...product, user: UserID };
    });

    //Insert the Product into database
    await Product.insertMany(sampleProducts);
    console.log("Product Data Seeded Succesfully!");
    process.exit();
  } catch (error) {
    console.error("Error While Seeding the Data:", error);
    process.exit(1);
  }
};

seedData();
