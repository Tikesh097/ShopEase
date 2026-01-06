# ShopEase - E-Commerce Shopping Application 🛒

A modern, full-stack e-commerce platform built with the MERN stack, offering a seamless shopping experience for customers and comprehensive management tools for administrators.


## ✨ Features

### 🛍️ Customer Features
- **User Authentication** - Secure registration and login with JWT tokens
- **Smart Product Browsing** - Advanced filtering, search, and sorting capabilities
- **Shopping Cart** - Support for both guest and registered user carts
- **Seamless Checkout** - Integrated payment simulation system
- **Order Management** - Complete order history and tracking
- **Guest Cart Merging** - Automatic cart synchronization upon login

### 👨‍💼 Admin Features
- **User Management** - Full CRUD operations for user accounts
- **Product Management** - Add, edit, and delete products with image upload
- **Order Processing** - View all orders and update delivery status
- **Analytics Dashboard** - Comprehensive business insights (extensible)

### 🚀 Advanced Features
- **Image Management** - Cloudinary integration for optimized image hosting
- **Newsletter System** - Customer subscription management
- **Responsive Design** - Mobile-first approach for all devices
- **RESTful API** - Well-structured backend architecture

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React.js, Redux (optional), CSS/Bootstrap |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Atlas) |
| **Authentication** | JSON Web Tokens (JWT) |
| **Image Storage** | Cloudinary |
| **Additional Tools** | Multer, dotenv, bcryptjs |

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Cloudinary account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/shopease-project.git
   cd shopease-project
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   # Server Configuration
   PORT=8000
   
   # Database
   MONGO_URI=your-mongodb-atlas-connection-string
   
   # Authentication
   JWT_SECRET=your-super-secret-jwt-key
   
   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   ```

5. **Start the application**
   
   **Backend server:**
   ```bash
   cd backend
   npm run dev
   ```
   
   **Frontend (in a new terminal):**
   ```bash
   cd frontend
   npm start
   ```

6. **Access the application**
   - Frontend: https://shop-ease-65cc.vercel.app/
   - Backend API: https://shop-ease-gamma-ashen.vercel.app/

## 📡 API Documentation

### 🔐 Authentication Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/users/register` | Register new user | ❌ |
| `POST` | `/api/users/login` | User login | ❌ |
| `GET` | `/api/users/profile` | Get user profile | ✅ |

### 🛍️ Product Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/api/products` | Get all products (with filters) | ❌ |
| `GET` | `/api/products/:id` | Get product details | ❌ |
| `GET` | `/api/products/best-seller` | Get top 5 rated products | ❌ |
| `GET` | `/api/products/new-arrivals` | Get latest 8 products | ❌ |
| `GET` | `/api/products/similar/:id` | Get similar products | ❌ |

### 🛒 Cart Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/cart` | Add product to cart | ❌ |
| `PUT` | `/api/cart` | Update product quantity | ❌ |
| `DELETE` | `/api/cart` | Remove product from cart | ❌ |
| `GET` | `/api/cart` | Get cart contents | ❌ |
| `POST` | `/api/cart/merge` | Merge guest cart with user cart | ✅ |

### 💳 Checkout & Orders
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/checkout` | Create checkout session | ✅ |
| `PUT` | `/api/checkout/:id/pay` | Process payment | ✅ |
| `POST` | `/api/checkout/:id/finalize` | Complete order | ✅ |
| `GET` | `/api/orders/my-orders` | Get user's orders | ✅ |
| `GET` | `/api/orders/:id` | Get order details | ✅ |

### 👨‍💼 Admin Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/api/admin/users` | Get all users | ✅ Admin |
| `POST` | `/api/admin/users` | Create new user | ✅ Admin |
| `PUT` | `/api/admin/users/:id` | Update user | ✅ Admin |
| `DELETE` | `/api/admin/users/:id` | Delete user | ✅ Admin |
| `GET` | `/api/admin/products` | Get all products | ✅ Admin |
| `POST` | `/api/admin/products` | Add new product | ✅ Admin |
| `PUT` | `/api/admin/products/:id` | Update product | ✅ Admin |
| `DELETE` | `/api/admin/products/:id` | Delete product | ✅ Admin |
| `GET` | `/api/admin/orders` | Get all orders | ✅ Admin |
| `PUT` | `/api/admin/orders/:id/deliver` | Mark order as delivered | ✅ Admin |

### 📁 Utility Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/upload` | Upload image to Cloudinary | ✅ Admin |
| `POST` | `/api/subscribe` | Subscribe to newsletter | ❌ |

## 📂 Project Structure

```
shopease-project/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Cart.js
│   │   ├── Checkout.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   ├── Subscriber.js
│   │   └── Users.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── productAdminRoutes.js
│   │   ├── adminOrderRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── checkoutRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   ├── subscribeRoute.js
│   │   ├── uploadRoutes.js
│   │   └── UserRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── App.js
│   ├── package.json
│   └── ...
└── README.md
```

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Vercel)
1. Set up your production environment variables
2. Build and deploy the backend
3. Update your frontend API endpoints

### Frontend Deployment (Netlify/Vercel)
1. Build the React application
2. Configure environment variables for production API URL
3. Deploy the built application

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow JavaScript/React best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 📞 Support

If you encounter any issues or have questions:

- 📧 Email: support@shopease.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/shopease-project/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/shopease-project/discussions)

## 🔗 Links

- [Live Demo](https://shopease-demo.netlify.app) *(Add your demo link)*
- [API Documentation](https://documenter.getpostman.com/your-api-docs) *(Add your API docs)*
- [Project Roadmap](https://github.com/yourusername/shopease-project/projects/1) *(Add your roadmap)*

---

<div align="center">

**Built with ❤️ using the MERN Stack**

[⭐ Star this repo](https://github.com/yourusername/shopease-project) • [🐛 Report Bug](https://github.com/yourusername/shopease-project/issues) • [💡 Request Feature](https://github.com/yourusername/shopease-project/issues)

</div>
