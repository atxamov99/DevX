# Pet Adoption Platform

A modern, full-featured pet adoption platform built with React, Redux Toolkit, and TailwindCSS. This application provides a comprehensive solution for pet adoption with user and admin functionality.

## Features

### User Features
- **Pet Catalog**: Browse pets with advanced filtering and search
- **Pet Details**: View detailed information about each pet
- **Adoption Requests**: Submit adoption applications
- **Favorites System**: Save favorite pets
- **Multi-language Support**: English, Russian, Uzbek
- **Dark/Light Theme**: Toggle between themes
- **Responsive Design**: Works on all devices
- **Offline Support**: Basic functionality when offline

### Admin Features
- **Dashboard**: Comprehensive analytics and statistics
- **Pet Management**: Add, edit, delete pets
- **User Management**: Manage user accounts
- **Request Management**: Review and process adoption requests
- **Role-based Access**: Super Admin, Moderator, Volunteer roles
- **Audit Logging**: Track administrative actions

### Technical Features
- **Redux State Management**: Centralized state with Redux Toolkit
- **LocalStorage Database**: Data persistence using localStorage
- **PWA Ready**: Progressive Web App capabilities
- **Real-time Notifications**: Toast notifications system
- **Form Validation**: Comprehensive input validation
- **Security**: Login rate limiting and session management
- **Error Handling**: Robust error boundaries and handling

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pet-adoption-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout/         # Layout components (Header, Footer, Sidebar)
│   ├── Pets/          # Pet-related components
│   └── UI/            # UI components (Modal, Loading, etc.)
├── pages/             # Page components
│   ├── Home/          # Home page
│   ├── Pets/          # Pet listing pages
│   ├── Auth/          # Authentication pages
│   └── Admin/         # Admin panel pages
├── store/             # Redux store configuration
│   ├── slices/        # Redux slices
│   └── store.js       # Store configuration
├── api/               # API layer
├── utils/             # Utility functions and constants
├── hooks/             # Custom React hooks
├── assets/            # Static assets
├── App.jsx            # Main App component
└── main.jsx           # Application entry point
```

## Data Structure

The application uses a JSON database structure with localStorage:

### Products (Pets)
```json
{
  "id": 1,
  "name": "Luna",
  "age": 2,
  "type": "dog",
  "breed": "Golden Retriever",
  "location": "Tashkent",
  "images": ["https://..."],
  "description": "Friendly and energetic...",
  "status": "available",
  "gender": "female",
  "size": "large",
  "vaccinated": true,
  "dateAdded": "2024-01-15"
}
```

### Users
```json
{
  "id": 1,
  "name": "Admin User",
  "email": "admin@petadopt.com",
  "password": "admin123",
  "role": "super_admin",
  "dateRegistered": "2024-01-01"
}
```

### Requests
```json
{
  "id": 1,
  "productId": 1,
  "userId": 2,
  "status": "pending",
  "message": "I would love to adopt...",
  "dateRequested": "2024-02-20",
  "contactInfo": {
    "phone": "+998901234567",
    "address": "123 Main St, Tashkent"
  }
}
```

## Demo Accounts

### Admin Access
- **Email**: admin@petadopt.com
- **Password**: admin123
- **Role**: Super Admin

### Moderator Access
- **Email**: mod@petadopt.com
- **Password**: mod123
- **Role**: Moderator

### User Access
- **Email**: john@example.com
- **Password**: user123
- **Role**: User

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **Frontend**: React 18, JSX
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Charts**: Chart.js with react-chartjs-2
- **HTTP Client**: Axios
- **Build Tool**: Vite

## Key Features Implementation

### Authentication System
- Email/password authentication
- Role-based access control
- Login attempt limiting
- Session timeout management
- Remember me functionality

### Pet Management
- CRUD operations for pets
- Image handling with placeholder support
- Advanced filtering (type, location, age, size, gender)
- Search functionality
- Favorites system

### Adoption Workflow
- Application form with validation
- Admin approval process
- Status tracking (pending, approved, rejected)
- Notification system

### Admin Dashboard
- Real-time statistics
- Interactive charts and graphs
- User management
- Request processing
- Audit logging

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions
- Optimized performance

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team or create an issue in the repository.