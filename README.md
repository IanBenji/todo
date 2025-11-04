# React Native Todo Application with Expo

A complete mobile todo application built with React Native and Expo, featuring user authentication, role-based access control, and an admin approval system.

## Features

### Authentication & Authorization
- User signup and login with email and password
- Role-based access control (Admin and Regular User)
- Pending user approval system
- Secure session management with AsyncStorage

### Admin Features
- View all pending user registrations
- Approve or reject user accounts
- Real-time pending user statistics
- Admin-specific dashboard

### User Features
- Create, read, update, and delete personal todos
- Mark todos as complete/incomplete
- Todo statistics (total, completed, active)
- Clean, intuitive mobile interface

### Technical Features
- Context API for state management
- React Navigation for routing
- AsyncStorage for data persistence
- Form validation and error handling
- Loading states and user feedback
- Pull-to-refresh functionality

## Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **React Navigation** - Navigation library
- **AsyncStorage** - Local data persistence
- **Context API** - State management

## Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Expo Go app (for testing on physical devices)
- iOS Simulator or Android Emulator (optional)

## Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/IanBenji/todo
cd todo
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Run on your device or emulator:**
   - **iOS Simulator:** Press `i` in the terminal
   - **Android Emulator:** Press `a` in the terminal
   - **Physical Device:** Scan the QR code with Expo Go app

## Project Structure

```
todo/
├── src/
│   ├── contexts/
│   │   └── AuthContext.tsx         # Authentication state management
│   ├── screens/
│   │   ├── LoginScreen.tsx         # Login interface
│   │   ├── SignupScreen.tsx        # User registration
│   │   ├── TodoListScreen.tsx      # Todo management for users
│   │   └── AdminPanelScreen.tsx    # Admin user approval panel
│   ├── utils/
│   │   └── storage.ts              # AsyncStorage operations
│   └── types/
│       └── index.ts                # TypeScript type definitions
├── assets/                         # Images and static files
├── App.tsx                         # Main app component with navigation
├── app.json                        # Expo configuration
└── package.json                    # Dependencies
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser (limited functionality)

## Usage Guide

### For Regular Users:

1. **Sign Up:**
   - Open the app and tap "Sign up"
   - Enter your email and password
   - Select "User" as your role
   - Submit and wait for admin approval

2. **After Approval:**
   - Login with your credentials
   - Create todos using the + button
   - Tap on a todo to mark it complete/incomplete
   - Edit or delete todos using the action buttons

### For Admins:

1. **Sign Up:**
   - Open the app and tap "Sign up"
   - Enter your email and password
   - Select "Admin" as your role
   - Wait for another admin to approve (or approve yourself if you have access to the storage)

2. **Manage Users:**
   - Login to see the Admin Panel
   - View all pending user registrations
   - Approve or reject users
   - Pull down to refresh the list

## Data Storage

The app uses AsyncStorage to persist data locally on the device:

- **Users:** Stored with email, password (in production, use proper encryption), role, and status
- **Todos:** Stored with title, description, completion status, and creation date
- **Current User:** Active session information

**Note:** In a production environment, you should:
- Use a secure backend API
- Implement proper password hashing
- Use secure token-based authentication (JWT)
- Add data encryption for sensitive information

## Security Considerations

This is a demonstration app. For production use, implement:

1. **Backend API:** Replace AsyncStorage with a secure backend
2. **Password Hashing:** Never store plain text passwords
3. **Token Authentication:** Use JWT or OAuth
4. **Data Encryption:** Encrypt sensitive data
5. **HTTPS:** Always use secure connections
6. **Input Sanitization:** Validate and sanitize all inputs
7. **Rate Limiting:** Prevent abuse of authentication endpoints

## Future Enhancements

- [ ] Todo categories and tags
- [ ] Due dates and reminders
- [ ] Priority levels
- [ ] Search and filter functionality
- [ ] Dark mode support
- [ ] Push notifications
- [ ] Cloud sync with backend API
- [ ] Biometric authentication
- [ ] Shared todos between users
- [ ] Export/import functionality

## Troubleshooting

### App won't start:
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules
npm install

# Clear Expo cache
expo start -c
```

### Navigation issues:
- Make sure all navigation dependencies are installed
- Check that screens are properly imported in App.tsx

### Data not persisting:
- Check AsyncStorage permissions
- Verify storage operations in utils/storage.ts

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Documentation](https://reactnavigation.org/docs/getting-started)
- [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)

## Support

For issues and questions:
- Open an issue on GitHub
- Check the [Expo documentation](https://docs.expo.dev/)
- Visit [React Native community](https://reactnative.dev/community/overview)
