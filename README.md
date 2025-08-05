# 🏨 Hotel Management System

A full-stack web application for managing hotel operations including check-ins, check-outs, bookings, and reporting.

## 🎯 Features

- **User Authentication**: Manager and Receptionist roles
- **Booking Management**: Create, view, and manage room reservations
- **Check-in/Check-out**: Process guest arrivals and departures
- **Reporting**: Generate hotel performance reports
- **Forecasting**: Basic booking predictions
- **Payment Processing**: Mock payment handling

## 🛠️ Technology Stack

### Frontend
- **React.js**: User interface framework
- **Material UI**: Modern UI components
- **Bulma**: CSS framework for styling
- **Axios**: HTTP client for API calls
- **React Router**: Navigation between pages
- **TypeScript**: Type-safe development

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MSSQL**: Database (SQL Server)
- **JWT**: Authentication (future enhancement)
- **CORS**: Cross-origin resource sharing
- **Helmet**: Security middleware
- **Morgan**: HTTP request logger

## 📁 Project Structure

```
Hotel Management System/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   └── services/      # API services
│   └── package.json       # Frontend dependencies
├── server/                # Node.js backend
│   ├── config/            # Configuration files
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/            # Data models
│   ├── routes/            # API routes
│   └── package.json       # Backend dependencies
├── docs/                  # Documentation
│   ├── *.puml            # PlantUML diagrams
│   └── README-Diagrams.md # Diagram documentation
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- SQL Server (for production)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Web Based Hotel Management System"
   ```

2. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../server
   npm install
   ```

4. **Set up environment variables**
   ```bash
   # In server directory, create .env file
   cp .env.example .env
   # Edit .env with your database configuration
   ```

5. **Start the development servers**

   **Backend (Terminal 1):**
   ```bash
   cd server
   npm start
   ```

   **Frontend (Terminal 2):**
   ```bash
   cd client
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Check-in/Check-out
- `POST /api/checkin` - Process check-in
- `POST /api/checkout` - Process check-out

### Reports
- `GET /api/reports` - Generate reports
- `GET /api/forecast` - Get booking forecasts

## 🗄️ Database Schema

The system uses SQL Server with the following main entities:
- **Users**: Hotel staff accounts
- **Guests**: Customer information
- **Rooms**: Room details and availability
- **Bookings**: Reservation data
- **CheckIns/CheckOuts**: Transaction records
- **Payments**: Payment processing
- **Reports**: Generated reports

## 📋 UML Diagrams

The project includes comprehensive UML diagrams in the `docs/` directory:
- **Use Case Diagram**: System functionality overview
- **Class Diagram**: Object-oriented structure
- **Sequence Diagrams**: Process flows
- **State Diagrams**: Entity lifecycles
- **Activity Diagram**: Complete workflow
- **Component Diagram**: System architecture
- **Deployment Diagram**: Infrastructure layout
- **ER Diagram**: Database schema

## 🔧 Development

### Available Scripts

**Frontend:**
```bash
npm start          # Start development server
npm test           # Run tests
npm run build      # Build for production
```

**Backend:**
```bash
npm start          # Start development server
npm run dev        # Start with nodemon
npm test           # Run tests
```

### Code Style
- Frontend: ESLint + Prettier
- Backend: ESLint + Prettier
- TypeScript for type safety

## 🧪 Testing

```bash
# Frontend tests
cd client
npm test

# Backend tests
cd server
npm test
```

## 📦 Deployment

### Frontend Deployment
```bash
cd client
npm run build
# Deploy build/ folder to your hosting service
```

### Backend Deployment
```bash
cd server
npm install --production
# Deploy to your server (Heroku, AWS, etc.)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- Material-UI for the beautiful components
- Express.js community for the excellent framework
- React team for the amazing frontend library

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

---

**Note**: This is a development project. For production use, ensure proper security measures, environment variables, and database configuration. 