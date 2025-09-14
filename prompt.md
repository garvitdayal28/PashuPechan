# SIH Frontend Package Usage Instructions

## Installed Packages Usage Guide

### 1. **Axios** (HTTP Requests)
```jsx
import axios from 'axios';

// GET request
const fetchData = async () => {
  try {
    const response = await axios.get('https://api.example.com/data');
    console.log(response.data);
  } catch (error) {
    console.error('Error:', error);
  }
};

// POST request
const postData = async (data) => {
  try {
    const response = await axios.post('https://api.example.com/users', data);
    console.log('Created:', response.data);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### 2. **Zustand** (State Management)
```jsx
// Create store (src/store/useStore.js)
import { create } from 'zustand';

const useStore = create((set) => ({
  user: null,
  count: 0,
  setUser: (user) => set({ user }),
  increment: () => set((state) => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
}));

export default useStore;

// Use in component
import useStore from './store/useStore';

function Counter() {
  const { count, increment, reset } = useStore();
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

### 3. **React Icons**
```jsx
import { FaHome, FaUser, FaCog } from 'react-icons/fa';
import { MdEmail, MdPhone } from 'react-icons/md';
import { AiOutlineHeart } from 'react-icons/ai';

function IconExample() {
  return (
    <div>
      <FaHome size={24} color="blue" />
      <FaUser className="text-red-500 text-xl" />
      <MdEmail />
    </div>
  );
}
```

### 4. **React Hot Toast** (Notifications)
```jsx
// Add Toaster to main.jsx or App.jsx
import { Toaster } from 'react-hot-toast';

// In your component
import toast from 'react-hot-toast';

function NotificationExample() {
  const showSuccess = () => toast.success('Success!');
  const showError = () => toast.error('Error occurred!');
  const showLoading = () => toast.loading('Loading...');
  const showCustom = () => toast('Custom message', {
    duration: 4000,
    position: 'top-center',
  });

  return (
    <div>
      <button onClick={showSuccess}>Success Toast</button>
      <button onClick={showError}>Error Toast</button>
      <Toaster />
    </div>
  );
}
```

### 5. **Framer Motion** (Animations)
```jsx
import { motion } from 'framer-motion';

function AnimationExample() {
  return (
    <div>
      {/* Fade in animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Fade in content
      </motion.div>

      {/* Slide animation */}
      <motion.div
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        Slide in content
      </motion.div>

      {/* Hover animation */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        Hover me
      </motion.button>
    </div>
  );
}
```

### 6. **Tailwind CSS** (Styling)
```jsx
function TailwindExample() {
  return (
    <div className="bg-blue-500 text-white p-4 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4">Title</h1>
      <p className="text-sm opacity-80">Description</p>
      <button className="bg-white text-blue-500 px-4 py-2 rounded mt-4 hover:bg-gray-100 transition-colors">
        Click me
      </button>
    </div>
  );
}
```

## AI Model Instructions for Frontend Development

### Creating Components with AI

When asking AI to create components, use these structured prompts:

#### 1. **Component Creation Prompt Template**
```
Create a React component for [COMPONENT_NAME] that:
- Uses [SPECIFIC_PACKAGES] from our installed dependencies
- Has [FUNCTIONALITY_DESCRIPTION]
- Follows [DESIGN_REQUIREMENTS]
- Implements [STATE_MANAGEMENT] if needed
- Uses Tailwind CSS for styling

Requirements:
- Responsive design
- Accessibility features
- Error handling
- TypeScript support (if applicable)
```

#### 2. **State Management Prompt**
```
Create a Zustand store for [FEATURE_NAME] that manages:
- [STATE_PROPERTIES]
- [ACTIONS/METHODS]
- [ASYNC_OPERATIONS] if needed
- [PERSISTENCE] if required

Include proper TypeScript types and error handling.
```

#### 3. **API Integration Prompt**
```
Create an API service using Axios for [API_NAME] that:
- Handles [ENDPOINTS]
- Includes error handling with toast notifications
- Uses proper TypeScript interfaces
- Implements loading states
- Has retry logic if needed
```

#### 4. **Animation Prompt**
```
Add Framer Motion animations to [COMPONENT_NAME] with:
- [ENTRANCE_ANIMATIONS]
- [INTERACTION_ANIMATIONS]
- [EXIT_ANIMATIONS]
- Performance optimizations
- Accessibility considerations
```

#### 5. **Styling Prompt**
```
Style [COMPONENT_NAME] with Tailwind CSS featuring:
- [DESIGN_SYSTEM_COLORS]
- [RESPONSIVE_BREAKPOINTS]
- [HOVER_STATES]
- [FOCUS_STATES]
- [DARK_MODE] support if needed
```

### Best Practices for AI Prompts

1. **Be Specific**: Include exact package names and versions
2. **Provide Context**: Mention the project structure and existing components
3. **Include Constraints**: Specify performance, accessibility, or browser requirements
4. **Request Documentation**: Ask for comments and usage examples
5. **Ask for Testing**: Request test cases or testing strategies

### Example Complete Prompt
```
Create a user profile component using our React + Vite setup with:
- Zustand for user state management
- Axios for API calls to update profile
- React Hot Toast for success/error notifications
- React Icons for UI icons
- Framer Motion for smooth transitions
- Tailwind CSS for responsive styling

The component should handle:
- Profile image upload
- Form validation
- Loading states
- Error handling
- Mobile responsiveness
```