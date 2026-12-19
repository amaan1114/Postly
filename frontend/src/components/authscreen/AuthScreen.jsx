import { useState } from 'react'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import {
  AutoAwesomeRounded,
  Groups2Rounded,
  MailOutlineRounded,
  ShieldOutlined,
  VisibilityOffRounded,
  VisibilityRounded,
} from '@mui/icons-material'
import {
  getCurrentUser,
  signInUser,
  signUpUser,
} from '../../lib/api/user/userApi.js'

function AuthScreen({ onSuccess, initialError = '' }) {
  const [isSignUp, setIsSignUp] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [authError, setAuthError] = useState(initialError)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setAuthError('')
    setIsSubmitting(true)

    try {
      if (isSignUp) {
        await signUpUser({ username: username.trim(), email, password })
      } else {
        await signInUser({ userEmail: email, password })
      }

      onSuccess(await getCurrentUser())
    } catch (error) {
      setAuthError(
        error?.response?.data?.message ||
          'Unable to authenticate. Check your connection and try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        p: { xs: 0, sm: 4 },
        background:
          'radial-gradient(ellipse at 8% 10%, rgba(37,131,255,.11), transparent 34%), #090e1b',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr .92fr' },
          width: 'min(1120px, 100%)',
          minHeight: { xs: '100vh', sm: 690 },
          overflow: 'hidden',
          border: { xs: 0, sm: '1px solid rgba(255,255,255,.08)' },
          borderRadius: { xs: 0, sm: '30px' },
          bgcolor: '#10182a',
          boxShadow: { xs: 'none', sm: '0 28px 90px rgba(0,0,0,.34)' },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            minHeight: { xs: 0, md: 690 },
            overflow: 'hidden',
            px: { xs: 3, sm: 5.25 },
            pt: { xs: 1.5, sm: 3.5 },
            pb: { xs: 3, sm: 4.75 },
            color: '#121b2c',
            background:
              'radial-gradient(circle at 85% 20%, rgba(255,255,255,.25), transparent 22%), linear-gradient(145deg, #f8cb43 0%, #edb728 56%, #f5c93c 100%)',
            '&::before, &::after': {
              position: 'absolute',
              width: 300,
              height: 300,
              border: '1px solid rgba(15,42,63,.12)',
              borderRadius: '50%',
              content: '""',
              pointerEvents: 'none',
            },
            '&::before': { top: 100, right: -120 },
            '&::after': { top: 128, right: -92 },
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              position: 'relative',
              display: 'grid',
              width: '100%',
              height: { xs: 180, sm: 295 },
              flex: { xs: '0 0 180px', sm: '0 0 295px' },
              placeItems: 'center',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                width: { xs: 150, sm: 220 },
                height: { xs: 150, sm: 220 },
                border: '2px solid rgba(25,68,96,.17)',
                borderRadius: '50%',
                transform: 'scaleX(1.34) rotate(-23deg)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                width: { xs: 125, sm: 175 },
                height: { xs: 125, sm: 175 },
                border: '2px solid rgba(25,68,96,.17)',
                borderRadius: '50%',
                transform: 'scaleX(1.32) rotate(33deg)',
              }}
            />
            <Paper
              elevation={0}
              sx={{
                zIndex: 1,
                display: 'grid',
                width: { xs: 112, sm: 140 },
                height: { xs: 91, sm: 120 },
                placeItems: 'center',
                border: '5px solid #fff3cc',
                borderRadius: '25px',
                background: 'linear-gradient(145deg, #82d6bf, #44b3a5)',
                boxShadow: '0 18px 30px rgba(28,79,81,.2)',
                transform: 'rotate(-7deg)',
              }}
            >
              <Groups2Rounded sx={{ fontSize: { xs: 48, sm: 64 }, color: '#0e2842' }} />
            </Paper>
            <Avatar
              sx={{
                position: 'absolute',
                zIndex: 2,
                top: { xs: 17, sm: 54 },
                left: 'calc(50% - 112px)',
                width: 48,
                height: 48,
                border: '4px solid #f8d45f',
                bgcolor: '#df6655',
                fontWeight: 800,
                boxShadow: '0 6px 15px rgba(19,38,58,.2)',
                transform: { xs: 'translateX(28px)', sm: 'none' },
              }}
            >
              J
            </Avatar>
            <Avatar
              sx={{
                position: 'absolute',
                zIndex: 2,
                right: 'calc(50% - 123px)',
                bottom: { xs: 12, sm: 42 },
                width: 48,
                height: 48,
                border: '4px solid #f8d45f',
                bgcolor: '#315f9d',
                fontWeight: 800,
                boxShadow: '0 6px 15px rgba(19,38,58,.2)',
                transform: { xs: 'translateX(-31px)', sm: 'none' },
              }}
            >
              M
            </Avatar>
            <Box
              sx={{
                position: 'absolute',
                top: { xs: 13, sm: 46 },
                right: 'calc(50% - 118px)',
                color: '#e95f65',
                fontSize: 28,
              }}
            >
              ✦
            </Box>
            <Box
              sx={{
                position: 'absolute',
                bottom: { xs: 3, sm: 31 },
                left: 'calc(50% - 140px)',
                color: '#e95f65',
                fontSize: 19,
              }}
            >
              ✦
            </Box>
          </Box>

          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              maxWidth: 470,
              m: 'auto auto 0',
              pt: { xs: 0, sm: 2.5 },
            }}
          >
            <Typography
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                mb: { xs: 1, sm: 2 },
                color: '#28415b',
                fontSize: { xs: 10, sm: 13 },
                fontWeight: 800,
                letterSpacing: '.04em',
                textTransform: 'uppercase',
              }}
            >
              <AutoAwesomeRounded sx={{ fontSize: 17 }} />
              A little more social
            </Typography>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: 34, sm: 'clamp(38px, 4vw, 53px)' },
                fontWeight: 850,
                letterSpacing: '-.065em',
                lineHeight: 1.03,
              }}
            >
              Good ideas
              <br />
              find their people.
            </Typography>
            <Typography
              sx={{
                maxWidth: 390,
                mt: { xs: 1.1, sm: 2.25 },
                color: '#37445a',
                fontSize: { xs: 13, sm: 16 },
                lineHeight: 1.65,
              }}
            >
              Share what you&apos;re thinking, discover fresh perspectives, and
              make something meaningful together.
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                display: { xs: 'none', sm: 'flex' },
                mt: 2.75,
                color: '#35465d',
                alignItems: 'center',
              }}
            >
              <Stack direction="row-reverse" sx={{ '& .MuiAvatar-root + .MuiAvatar-root': { mr: -1.1 } }}>
                <Avatar sx={{ width: 27, height: 27, border: '2px solid #f5c83f', bgcolor: '#0e7893', fontSize: 10 }}>A</Avatar>
                <Avatar sx={{ width: 27, height: 27, border: '2px solid #f5c83f', bgcolor: '#eb7358', fontSize: 10 }}>R</Avatar>
                <Avatar sx={{ width: 27, height: 27, border: '2px solid #f5c83f', bgcolor: '#7257bf', fontSize: 10 }}>K</Avatar>
              </Stack>
              <Typography variant="body2" sx={{ fontSize: 12, fontWeight: 650 }}>
                A community made for sharing
              </Typography>
            </Stack>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'grid',
            alignItems: 'center',
            px: { xs: 3, sm: 5, md: 7.5 },
            py: { xs: 3, sm: 5 },
            borderRadius: { xs: '30px 30px 0 0', md: 0 },
            bgcolor: '#10182a',
          }}
        >
          <Box sx={{ width: '100%', maxWidth: 430, mx: 'auto' }}>
            <Stack
              direction="row"
              spacing={1.25}
              sx={{ mb: 4, alignItems: 'center' }}
            >
              <Box
                sx={{
                  display: 'grid',
                  width: 38,
                  height: 38,
                  placeItems: 'center',
                  borderRadius: '12px',
                  color: '#fff',
                  background: 'linear-gradient(145deg, #3892ff, #1261df)',
                  fontSize: 24,
                  fontWeight: 900,
                  letterSpacing: '-.09em',
                  lineHeight: 1,
                  boxShadow: '0 7px 20px rgba(37,131,255,.26)',
                }}
              >
                p.
              </Box>
              <Typography variant="h6" fontWeight={800} letterSpacing="-.04em">
                postly
              </Typography>
            </Stack>

            <Typography
              variant="h4"
              sx={{ fontSize: 31, fontWeight: 800, letterSpacing: '-.055em' }}
            >
              {isSignUp ? 'Create your account' : 'Welcome back'}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
              {isSignUp
                ? 'Join the conversation. Your corner of the internet starts here.'
                : 'Sign in to pick up right where you left off.'}
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                {isSignUp && (
                  <TextField
                    fullWidth
                    label="Username"
                    placeholder="samrivera"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    autoComplete="username"
                    inputProps={{ maxLength: 30 }}
                  />
                )}
                <TextField
                  fullWidth
                  label="Email address"
                  placeholder="you@example.com"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MailOutlineRounded fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  fullWidth
                  label="Password"
                  placeholder="At least 8 characters"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  inputProps={{ minLength: 8 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          onClick={() => setShowPassword((value) => !value)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOffRounded /> : <VisibilityRounded />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Stack>

              {authError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {authError}
                </Alert>
              )}

              {isSignUp && (
                <FormControlLabel
                  sx={{ mt: 1, alignItems: 'flex-start' }}
                  control={<Checkbox size="small" required />}
                  label={
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.7 }}>
                      I agree to the{' '}
                      <Box component="span" sx={{ color: 'primary.light', fontWeight: 750 }}>
                        Terms
                      </Box>{' '}
                      and{' '}
                      <Box component="span" sx={{ color: 'primary.light', fontWeight: 750 }}>
                        Privacy Policy
                      </Box>
                    </Typography>
                  }
                />
              )}

              <Button
                type="submit"
                fullWidth
                size="large"
                variant="contained"
                disabled={isSubmitting}
                sx={{ mt: isSignUp ? 2 : 3, py: 1.4 }}
              >
                {isSubmitting ? (
                  <CircularProgress size={22} color="inherit" />
                ) : isSignUp ? (
                  'Create account'
                ) : (
                  'Sign in'
                )}
              </Button>
            </Box>

            <Typography align="center" variant="body2" color="text.secondary" sx={{ mt: 3 }}>
              {isSignUp ? 'Already part of Postly?' : 'New to Postly?'}{' '}
              <Box
                component="button"
                type="button"
                onClick={() => {
                  setIsSignUp((value) => !value)
                  setAuthError('')
                }}
                sx={{
                  p: 0,
                  border: 0,
                  color: 'primary.light',
                  bgcolor: 'transparent',
                  cursor: 'pointer',
                  font: 'inherit',
                  fontWeight: 750,
                }}
              >
                {isSignUp ? 'Sign in' : 'Create an account'}
              </Box>
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              sx={{ mt: 3, justifyContent: 'center', alignItems: 'center' }}
            >
              <ShieldOutlined sx={{ color: 'success.main', fontSize: 18 }} />
              <Typography variant="caption" color="text.secondary">
                Your information stays yours
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default AuthScreen
