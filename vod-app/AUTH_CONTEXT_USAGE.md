# AuthContext Usage Guide

## Overview

The `AuthContext` provides a centralized way to manage user authentication state across your entire React Native app. It wraps Firebase authentication and provides easy-to-use methods and state.

---

## ✅ Features

- **User State Management**: Automatically tracks user authentication state
- **Loading States**: Know when auth operations are in progress
- **Error Handling**: Centralized error management
- **Auth Methods**: Sign up, sign in, sign out, password reset
- **Helper Properties**: Easy access to user info
- **Automatic Updates**: User state updates automatically when auth changes

---

## 📦 Setup

The `AuthProvider` is already set up in `App.tsx`:

```tsx
import { AuthProvider } from './contexts/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      {/* Your app components */}
    </AuthProvider>
  );
}
```

---

## 🎣 Using the Hook

Import and use the `useAuth` hook in any component:

```tsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, loading, signIn, signOut } = useAuth();
  
  // Use auth state and methods
}
```

---

## 📚 Available Properties & Methods

### State Properties

| Property | Type | Description |
|----------|------|-------------|
| `user` | `User \| null` | Firebase user object (null if not authenticated) |
| `loading` | `boolean` | True when auth operation is in progress |
| `error` | `string \| null` | Current error message (if any) |
| `isAuthenticated` | `boolean` | Convenience: `user !== null` |
| `userEmail` | `string \| null` | User's email address |
| `userName` | `string \| null` | User's display name or email username |
| `userId` | `string \| null` | User's unique ID (uid) |

### Methods

| Method | Parameters | Description |
|--------|-----------|-------------|
| `signUp` | `(email, password, displayName?)` | Create new user account |
| `signIn` | `(email, password)` | Sign in existing user |
| `signInWithGoogle` | `()` | Sign in with Google (when implemented) |
| `signOut` | `()` | Sign out current user |
| `resetPassword` | `(email)` | Send password reset email |
| `clearError` | `()` | Clear current error message |

---

## 💡 Usage Examples

### Example 1: Check Authentication Status

```tsx
import { useAuth } from '../contexts/AuthContext';

function HomeScreen() {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <ActivityIndicator />;
  }

  if (!isAuthenticated) {
    return <Text>Please sign in</Text>;
  }

  return (
    <View>
      <Text>Welcome, {user?.email}!</Text>
    </View>
  );
}
```

### Example 2: Sign In

```tsx
import { useAuth } from '../contexts/AuthContext';

function LoginScreen() {
  const { signIn, loading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await signIn(email, password);
      // Navigation will happen automatically via auth state change
    } catch (err) {
      // Error is already in context.error
      console.log('Login failed:', error);
    }
  };

  return (
    <View>
      <TextInput value={email} onChangeText={setEmail} />
      <TextInput value={password} onChangeText={setPassword} secureTextEntry />
      <Button title="Sign In" onPress={handleLogin} disabled={loading} />
      {error && <Text style={{ color: 'red' }}>{error}</Text>}
    </View>
  );
}
```

### Example 3: Sign Up

```tsx
import { useAuth } from '../contexts/AuthContext';

function SignUpScreen() {
  const { signUp, loading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSignUp = async () => {
    try {
      await signUp(email, password, name);
      // User is automatically signed in after sign up
    } catch (err) {
      console.log('Sign up failed:', error);
    }
  };

  return (
    <View>
      <TextInput value={name} onChangeText={setName} placeholder="Name" />
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" />
      <TextInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
      <Button title="Sign Up" onPress={handleSignUp} disabled={loading} />
      {error && <Text style={{ color: 'red' }}>{error}</Text>}
    </View>
  );
}
```

### Example 4: Profile Screen with Sign Out

```tsx
import { useAuth } from '../contexts/AuthContext';

function ProfileScreen() {
  const { user, userName, userEmail, signOut, loading } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      // User will be automatically redirected to login
    } catch (err) {
      Alert.alert('Error', 'Failed to sign out');
    }
  };

  return (
    <View>
      <Text>Name: {userName}</Text>
      <Text>Email: {userEmail}</Text>
      <Button 
        title="Sign Out" 
        onPress={handleSignOut} 
        disabled={loading}
      />
    </View>
  );
}
```

### Example 5: Protected Route

```tsx
import { useAuth } from '../contexts/AuthContext';

function ProtectedComponent() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <ActivityIndicator />;
  }

  if (!isAuthenticated) {
    return <Text>Access denied. Please sign in.</Text>;
  }

  return <Text>Protected content here</Text>;
}
```

### Example 6: Display User Info

```tsx
import { useAuth } from '../contexts/AuthContext';

function UserInfo() {
  const { user, userName, userEmail, userId } = useAuth();

  return (
    <View>
      <Text>User ID: {userId}</Text>
      <Text>Name: {userName || 'Not set'}</Text>
      <Text>Email: {userEmail || 'Not set'}</Text>
      {user?.photoURL && (
        <Image source={{ uri: user.photoURL }} />
      )}
    </View>
  );
}
```

---

## 🔄 How It Works

1. **AuthProvider** wraps your app and listens to Firebase auth state changes
2. When user signs in/out, Firebase automatically updates
3. `onAuthStateChanged` listener updates the context state
4. All components using `useAuth` automatically re-render with new state
5. Navigation can react to `isAuthenticated` changes

---

## 🎯 Best Practices

### 1. Always Check Loading State
```tsx
const { loading, user } = useAuth();

if (loading) {
  return <ActivityIndicator />;
}
```

### 2. Handle Errors Gracefully
```tsx
const { error, clearError } = useAuth();

useEffect(() => {
  if (error) {
    Alert.alert('Error', error);
    clearError(); // Clear after showing
  }
}, [error]);
```

### 3. Use Helper Properties
```tsx
// ✅ Good - Use helper properties
const { userName, userEmail } = useAuth();

// ❌ Avoid - Accessing nested properties directly
const { user } = useAuth();
const email = user?.email;
```

### 4. Don't Call Auth Methods in Render
```tsx
// ❌ Bad
function Component() {
  const { signIn } = useAuth();
  signIn(email, password); // Don't do this!
}

// ✅ Good
function Component() {
  const { signIn } = useAuth();
  const handleClick = () => {
    signIn(email, password);
  };
}
```

---

## 🚨 Error Handling

Errors are automatically caught and stored in `error`. You can:

1. **Display in UI**:
```tsx
{error && <Text style={{ color: 'red' }}>{error}</Text>}
```

2. **Show Alert**:
```tsx
useEffect(() => {
  if (error) {
    Alert.alert('Error', error);
  }
}, [error]);
```

3. **Clear manually**:
```tsx
const { clearError } = useAuth();
clearError();
```

---

## 📝 TypeScript Support

The context is fully typed. You'll get:
- Autocomplete for all properties and methods
- Type checking for parameters
- Type inference for return values

---

## 🔗 Integration with Navigation

The `AppNavigator` already uses the context:

```tsx
const { user, loading } = useAuth();

if (loading) {
  return <ActivityIndicator />;
}

return (
  <NavigationContainer>
    {!user ? <LoginStack /> : <MainStack />}
  </NavigationContainer>
);
```

---

## ✅ Summary

- ✅ Centralized auth state management
- ✅ Easy-to-use hook: `useAuth()`
- ✅ Automatic state updates
- ✅ Built-in error handling
- ✅ Loading states
- ✅ Helper properties for common user data
- ✅ TypeScript support
- ✅ Works seamlessly with Firebase

**The AuthContext is ready to use throughout your app!**

