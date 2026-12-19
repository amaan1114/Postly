import { useEffect, useState } from 'react'
import {
  Box,
  CircularProgress,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from '@mui/material'
import AuthScreen from './components/authscreen/AuthScreen.jsx'
import FeedScreen from './components/feed/FeedScreen.jsx'
import { getCurrentUser, signOutUser } from './lib/api/user/userApi.js'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#2583ff' },
    secondary: { main: '#f1bb36' },
    background: { default: '#090e1b', paper: '#111a2c' },
    text: { primary: '#f5f7fb', secondary: '#9aa5ba' },
    success: { main: '#20bd91' },
  },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { minWidth: 320, backgroundColor: '#090e1b' },
        body: { minWidth: 320, minHeight: '100vh' },
        '#root': { minHeight: '100vh' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12, textTransform: 'none', fontWeight: 700 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
  },
})

function App() {
  const [user, setUser] = useState(null)
  const [isCheckingSession, setIsCheckingSession] = useState(true)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    let isMounted = true

    getCurrentUser()
      .then((currentUser) => {
        if (isMounted) setUser(currentUser)
      })
      .catch((error) => {
        if (!isMounted) return

        setUser(null)
        if (error?.response?.status !== 401) {
          setAuthError(
            error?.response?.data?.message ||
              'Unable to verify your session. Check your connection and try again.',
          )
        }
      })
      .finally(() => {
        if (isMounted) setIsCheckingSession(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleAuthSuccess = (currentUser) => {
    setUser(currentUser)
    setAuthError('')
  }

  const handleSignOut = async () => {
    await signOutUser()
    setUser(null)
    setAuthError('')
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {isCheckingSession ? (
        <Box
          sx={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            bgcolor: 'background.default',
          }}
        >
          <CircularProgress aria-label="Checking your session" />
        </Box>
      ) : user ? (
        <FeedScreen user={user} onSignOut={handleSignOut} />
      ) : (
        <AuthScreen onSuccess={handleAuthSuccess} initialError={authError} />
      )}
    </ThemeProvider>
  )
}

export default App
