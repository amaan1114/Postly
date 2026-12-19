import { useState } from 'react'
import {
  Avatar,
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import {
  ArrowBackRounded,
  InsertEmoticonOutlined,
  PublicRounded,
  SendRounded,
} from '@mui/icons-material'

function PostComposer({ username, userInitials, onCancel, onSubmit }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const content = text.trim()
    if (!content) return
    onSubmit(content)
    setText('')
  }

  return (
    <Box sx={{ pt: { xs: 0, md: 1 } }}>
      <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: 'center' }}>
        <IconButton
          onClick={onCancel}
          aria-label="Back to feed"
          sx={{ border: '1px solid rgba(154,165,186,.13)', color: '#bdc7d9' }}
        >
          <ArrowBackRounded />
        </IconButton>
        <Box>
          <Typography
            variant="h4"
            sx={{ fontSize: { xs: 27, sm: 34 }, fontWeight: 800, letterSpacing: '-.05em' }}
          >
            Create a post
          </Typography>
          <Typography color="text.secondary">
            A thought can start a great conversation.
          </Typography>
        </Box>
      </Stack>

      <Paper
        component="form"
        onSubmit={handleSubmit}
        elevation={0}
        sx={{
          p: { xs: 2, sm: 2.75 },
          border: '1px solid rgba(154,165,186,.14)',
          borderRadius: '20px',
          bgcolor: '#111a2c',
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Avatar sx={{ width: 48, height: 48, bgcolor: '#2583ff' }}>
            {userInitials}
          </Avatar>
          <Box>
            <Typography fontWeight={750}>{username}</Typography>
            <Button
              type="button"
              size="small"
              startIcon={<PublicRounded />}
              sx={{ minHeight: 24, px: 0.6, color: 'text.secondary', fontSize: 11 }}
            >
              Anyone can reply
            </Button>
          </Box>
        </Stack>

        <TextField
          multiline
          minRows={7}
          maxRows={14}
          fullWidth
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="What's on your mind?"
          inputProps={{ maxLength: 1000, 'aria-label': 'Post text' }}
          sx={{
            my: 2.75,
            '& .MuiOutlinedInput-root': {
              alignItems: 'flex-start',
              p: 0,
              fontSize: 17,
              lineHeight: 1.65,
            },
            '& .MuiOutlinedInput-notchedOutline': { border: 0 },
            '& textarea': { p: 0 },
            '& textarea::placeholder': { color: '#77839a', opacity: 1 },
          }}
        />

        <Stack
          direction="row"
          sx={{
            alignItems: { xs: 'flex-end', sm: 'center' },
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1,
            pt: 1.75,
            borderTop: '1px solid rgba(154,165,186,.13)',
          }}
        >
          <Stack direction="row" spacing={1}>
            <Button
              type="button"
              startIcon={<InsertEmoticonOutlined />}
              onClick={() => setText((current) => `${current}${current ? ' ' : ''}🙂`)}
              sx={{ color: '#7fb7ff', fontSize: 12 }}
            >
              Emoji
            </Button>
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', ml: 'auto' }}>
            <Typography variant="caption" color="text.secondary">
              {text.length}/1000
            </Typography>
            <Button
              type="submit"
              variant="contained"
              endIcon={<SendRounded />}
              disabled={!text.trim()}
              sx={{ minWidth: { xs: 100, sm: 130 }, py: 1.1 }}
            >
              Post
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          mt: 2,
          p: 2.1,
          border: '1px solid rgba(241,187,54,.17)',
          borderRadius: '16px',
          bgcolor: 'rgba(241,187,54,.06)',
        }}
      >
        <Typography fontWeight={750} sx={{ color: 'secondary.main' }}>
          ✦ A little note
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Thoughtful posts make the best conversations. Keep it kind, keep it you.
        </Typography>
      </Paper>
    </Box>
  )
}

export default PostComposer
