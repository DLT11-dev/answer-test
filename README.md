# React Learning Project

Dự án học tập React với các ví dụ thực tế về Hooks, State Management, và Component Design.

## 🚀 Tech Stack

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server
- **Tailwind CSS** - Styling Framework
- **ESLint** - Code Linting

## 📁 Project Structure

```
src/
├── components/
│   └── Navigation.tsx          # Navigation component
├── pages/
│   ├── Section1/
│   │   ├── Question1.1.tsx     # useState vs useRef
│   │   ├── Question1.2.tsx     # Fix UserList Component
│   │   └── Question1.3.tsx     # useToggle Custom Hook
│   ├── Section2/
│   │   └── Question2.1.tsx     # UserProfile Component
│   ├── Section3/
│   │   └── Question3.1.tsx     # Modal Component
│   └── Section4/
│       └── Question4.1.tsx     # ProductList Code Review
├── App.tsx                     # Main App component
├── main.tsx                    # Entry point
└── index.css                   # Global styles
```

## 🎯 Learning Sections

### Section 1: React Hooks & State

#### Question 1.1: useState vs useRef
- **Concept**: So sánh useState và useRef
- **Demo**: Interactive examples showing re-renders vs persistent values
- **Key Points**:
  - `useState` triggers re-renders when updated
  - `useRef` doesn't trigger re-renders
  - `useRef` persists between renders

#### Question 1.2: Fix UserList Component
- **Original Issues**:
  - Missing `key` prop for list items
  - Incorrect `setSelectedUser` logic
  - Missing TypeScript types
  - Poor styling
- **Fixes Applied**:
  - Added unique `key={user.id}` prop
  - Fixed state management logic
  - Added proper TypeScript typing
  - Improved styling with Tailwind CSS

#### Question 1.3: useToggle Custom Hook
- **Features**:
  - Takes initial boolean value
  - Returns current state and toggle function
  - Includes reset function
- **Usage**: `const [isOn, toggle, reset] = useToggle(false)`

### Section 2: State Management & Effects

#### Question 2.1: UserProfile Component
- **Features**:
  - Fetches user data from API on mount
  - Shows loading state while fetching
  - Handles and displays errors
  - Allows editing user name with optimistic updates
  - Cancels requests on component unmount
- **API**: `https://jsonplaceholder.typicode.com/users/1`
- **Key Concepts**:
  - `useEffect` for data fetching
  - `AbortController` for request cancellation
  - Optimistic updates
  - Error handling

### Section 3: Component Design & Props

#### Question 3.1: Modal Component
- **Features**:
  - Open/close based on prop
  - Custom content as children
  - Backdrop click to close
  - Prevents body scroll when open
  - Custom close button
  - Accessible (keyboard navigation, focus management)
- **Usage Examples**:
  - Basic modal
  - Modal with custom content
  - Modal with custom close button

### Section 4: Code Review

#### Question 4.1: ProductList Review
- **Original Issues**:
  - Missing error handling
  - No loading state management
  - Missing key props
  - Poor TypeScript usage
  - Inefficient filtering
- **Improvements**:
  - Added comprehensive error handling
  - Better loading state management
  - Added proper TypeScript types
  - Optimized filtering logic
  - Enhanced UI/UX

## 🛠️ Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-learning-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📜 Available Scripts

```bash
# Development
npm run dev          # Start development server

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint
```

## 🎨 Styling

This project uses **Tailwind CSS** for styling:

- **Utility-first approach**: Rapid UI development
- **Responsive design**: Mobile-first approach
- **Custom components**: Reusable styled components
- **Dark mode support**: Ready for dark theme implementation

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `postcss.config.js` - PostCSS configuration
- `.eslintrc.json` - ESLint rules

## 📚 Key Learning Concepts

### React Hooks
- **useState**: Local component state
- **useRef**: Persistent values without re-renders
- **useEffect**: Side effects and lifecycle
- **useCallback**: Memoized functions

### State Management
- Local component state
- Optimistic updates
- Error handling patterns
- Request cancellation

### Component Design
- Props and children
- Accessibility (A11y)
- Keyboard navigation
- Focus management

### Best Practices
- TypeScript for type safety
- ESLint for code quality
- Proper error boundaries
- Performance optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is for educational purposes.

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)

---

**Happy Learning! 🚀**
