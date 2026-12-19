import { useEffect, useState } from 'react'
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import {
  AddRounded,
  ChatBubbleOutlineRounded,
  CloseRounded,
  ExploreOutlined,
  FavoriteRounded,
  HomeRounded,
  LogoutRounded,
  SendRounded,
} from '@mui/icons-material'
import {
  createPost,
  createPostComment,
  getPostComments,
  getPostLikes,
  getPosts,
  togglePostLike,
} from '../../lib/api/post/postApi.js'
import PostComposer from './PostComposer.jsx'

const cardSx = {
  border: '1px solid rgba(154,165,186,.13)',
  borderRadius: '20px',
  bgcolor: '#111a2c',
}

const errorMessage = (error, fallback) =>
  error?.response?.data?.message || fallback

const getTimeLabel = (date) => {
  const timestamp = new Date(date).getTime()
  if (!Number.isFinite(timestamp)) return 'Recently'

  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000))
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h`
  return new Date(timestamp).toLocaleDateString()
}

function Brand() {
  return (
    <Stack direction="row" spacing={1.2} sx={{ alignItems: 'center' }}>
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
      <Typography variant="h5" fontWeight={850} letterSpacing="-.06em">
        postly
      </Typography>
    </Stack>
  )
}

function PostCard({
  post,
  onLike,
  onOpenDetails,
  isLikePending,
}) {
  const [imageFailed, setImageFailed] = useState(false)
  const author = post.userId?.username || 'Postly user'
  const avatar = author
    .split(/[\s._-]+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  const likesCount = post.likesCount ?? 0
  const commentsCount = post.commentsCount ?? 0

  return (
    <Paper elevation={0} sx={{ ...cardSx, p: { xs: 2, sm: 2.5 } }}>
      <Stack
        direction="row"
        sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', minWidth: 0 }}>
          <Avatar
            sx={{ flexShrink: 0, width: 46, height: 46, bgcolor: '#5579bc', fontWeight: 800 }}
          >
            {avatar}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={0.75}
              sx={{ alignItems: 'center', flexWrap: 'wrap' }}
            >
              <Typography fontWeight={750}>{author}</Typography>
              <Typography variant="body2" color="text.secondary">
                @{author.replaceAll(' ', '').toLowerCase()}
              </Typography>
            </Stack>
            <Typography variant="caption" color="text.secondary">
              {getTimeLabel(post.createdAt)}
              {post.pending ? ' · Posting…' : ''}
            </Typography>
          </Box>
        </Stack>
      </Stack>

      <Typography
        sx={{
          my: 2,
          color: '#e2e7f0',
          fontSize: 14,
          lineHeight: 1.7,
          whiteSpace: 'pre-wrap',
        }}
      >
        {post.text}
      </Typography>
      {post.image && !imageFailed && (
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            maxHeight: 350,
            border: '1px solid rgba(255,255,255,.08)',
            borderRadius: '15px',
            background:
              'linear-gradient(150deg, rgba(22,63,90,.3), transparent), #1b2b3d',
          }}
        >
          <Box
            component="img"
            src={post.image}
            alt="A peaceful mountain lake"
            onError={() => setImageFailed(true)}
            sx={{
              display: 'block',
              width: '100%',
              maxHeight: 350,
              objectFit: 'cover',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              right: 1.5,
              bottom: 1.5,
              px: 1.25,
              py: 0.75,
              border: '1px solid rgba(255,255,255,.18)',
              borderRadius: '999px',
              color: '#fff',
              bgcolor: 'rgba(9,14,27,.62)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Typography variant="caption">A little room to breathe</Typography>
          </Box>
        </Box>
      )}

      <Stack
        direction="row"
        sx={{
          justifyContent: 'space-between',
          px: 0.5,
          pt: 1.5,
          pb: 1,
        }}
      >
        <Button
          onClick={() => onOpenDetails(post._id, 'likes')}
          disabled={post.pending}
          aria-label={`View ${likesCount} likes`}
          sx={{
            minWidth: 0,
            p: 0,
            color: 'text.secondary',
            fontSize: 12,
            fontWeight: 400,
            '&:hover': { color: 'primary.light', bgcolor: 'transparent' },
          }}
        >
          {likesCount.toLocaleString()} {likesCount === 1 ? 'person liked this' : 'people liked this'}
        </Button>
        <Button
          onClick={() => onOpenDetails(post._id, 'comments')}
          disabled={post.pending}
          aria-label={`View ${commentsCount} comments`}
          sx={{
            minWidth: 0,
            p: 0,
            color: 'text.secondary',
            fontSize: 12,
            fontWeight: 400,
            '&:hover': { color: 'primary.light', bgcolor: 'transparent' },
          }}
        >
          {commentsCount} {commentsCount === 1 ? 'comment' : 'comments'}
        </Button>
      </Stack>
      <Divider sx={{ borderColor: 'rgba(157,171,199,.12)' }} />
      <Stack direction="row" sx={{ justifyContent: 'space-around', pt: 0.5 }}>
        <Button
          onClick={() => onLike(post._id)}
          disabled={isLikePending || post.pending}
          startIcon={
            <FavoriteRounded sx={{ color: post.liked ? '#ff668b' : undefined }} />
          }
          color={post.liked ? 'error' : 'inherit'}
          sx={{ minWidth: 0, color: post.liked ? undefined : 'text.secondary', fontSize: 12 }}
        >
          Like
        </Button>
        <Button
          onClick={() => onOpenDetails(post._id, 'comments')}
          disabled={post.pending}
          startIcon={<ChatBubbleOutlineRounded />}
          color="inherit"
          sx={{ minWidth: 0, color: 'text.secondary', fontSize: 12 }}
        >
          Comment
        </Button>
      </Stack>
    </Paper>
  )
}

function FeedScreen({ user, onSignOut }) {
  const username = user.username
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState('feed')
  const [postsLoading, setPostsLoading] = useState(true)
  const [feedError, setFeedError] = useState('')
  const [pendingLikes, setPendingLikes] = useState(() => new Set())
  const [commentsByPost, setCommentsByPost] = useState({})
  const [loadingComments, setLoadingComments] = useState({})
  const [commentErrors, setCommentErrors] = useState({})
  const [likesByPost, setLikesByPost] = useState({})
  const [loadingLikes, setLoadingLikes] = useState({})
  const [likesErrors, setLikesErrors] = useState({})
  const [detailsDialog, setDetailsDialog] = useState(null)
  const [dialogComment, setDialogComment] = useState('')
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null)
  const [signingOut, setSigningOut] = useState(false)
  const firstName = username.split(' ')[0]
  const userInitials = username
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  useEffect(() => {
    let active = true

    getPosts()
      .then((fetchedPosts) => {
        if (active) setPosts(fetchedPosts)
      })
      .catch((error) => {
        if (active) {
          setFeedError(errorMessage(error, 'Could not load posts. Please try again.'))
        }
      })
      .finally(() => {
        if (active) setPostsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const handleLike = async (postId) => {
    const post = posts.find((item) => item._id === postId)
    if (!post || post.pending || pendingLikes.has(postId)) return

    const wasLiked = Boolean(post.liked)
    const previousCount = post.likesCount ?? 0
    setFeedError('')
    setPendingLikes((current) => new Set(current).add(postId))
    setPosts((currentPosts) =>
      currentPosts.map((item) =>
        item._id === postId
          ? {
              ...item,
              liked: !wasLiked,
              likesCount: Math.max(0, previousCount + (wasLiked ? -1 : 1)),
            }
          : item,
      ),
    )

    try {
      const result = await togglePostLike(postId)
      setPosts((currentPosts) =>
        currentPosts.map((item) => {
          if (item._id !== postId) return item
          const serverLiked = Boolean(result.liked)
          const adjustment =
            serverLiked === item.liked ? 0 : serverLiked ? 1 : -1
          return {
            ...item,
            liked: serverLiked,
            likesCount: Math.max(0, (item.likesCount ?? 0) + adjustment),
          }
        }),
      )
    } catch (error) {
      setPosts((currentPosts) =>
        currentPosts.map((item) =>
          item._id === postId
            ? { ...item, liked: wasLiked, likesCount: previousCount }
            : item,
        ),
      )
      setFeedError(errorMessage(error, 'Could not update the like. Please try again.'))
    } finally {
      setPendingLikes((current) => {
        const next = new Set(current)
        next.delete(postId)
        return next
      })
    }
  }

  const handleCreatePost = async (text) => {
    const temporaryId = `pending-${Date.now()}`
    setFeedError('')
    setPosts((currentPosts) => [
      {
        _id: temporaryId,
        userId: { username },
        text,
        likesCount: 0,
        commentsCount: 0,
        liked: false,
        createdAt: new Date().toISOString(),
        pending: true,
      },
      ...currentPosts,
    ])
    setPage('feed')

    try {
      const result = await createPost({ text })
      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post._id === temporaryId
            ? { ...post, _id: result.postId, pending: false }
            : post,
        ),
      )
    } catch (error) {
      setPosts((currentPosts) =>
        currentPosts.filter((post) => post._id !== temporaryId),
      )
      setFeedError(errorMessage(error, 'Could not publish the post. Please try again.'))
    }
  }

  const handleLoadComments = async (postId) => {
    if (commentsByPost[postId] !== undefined || loadingComments[postId]) return

    setLoadingComments((current) => ({ ...current, [postId]: true }))
    setCommentErrors((current) => ({ ...current, [postId]: '' }))
    try {
      const result = await getPostComments(postId)
      setCommentsByPost((current) => ({
        ...current,
        [postId]: result.comments ?? [],
      }))
      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post._id === postId
            ? { ...post, commentsCount: result.commentsCount ?? post.commentsCount }
            : post,
        ),
      )
    } catch (error) {
      setCommentErrors((current) => ({
        ...current,
        [postId]: errorMessage(error, 'Could not load comments. Please try again.'),
      }))
    } finally {
      setLoadingComments((current) => ({ ...current, [postId]: false }))
    }
  }

  const handleLoadLikes = async (postId) => {
    if (loadingLikes[postId]) return

    setLoadingLikes((current) => ({ ...current, [postId]: true }))
    setLikesErrors((current) => ({ ...current, [postId]: '' }))
    try {
      const usersWhoLiked = await getPostLikes(postId)
      setLikesByPost((current) => ({
        ...current,
        [postId]: usersWhoLiked ?? [],
      }))
    } catch (error) {
      setLikesErrors((current) => ({
        ...current,
        [postId]: errorMessage(error, 'Could not load likes. Please try again.'),
      }))
    } finally {
      setLoadingLikes((current) => ({ ...current, [postId]: false }))
    }
  }

  const handleOpenDetails = (postId, type) => {
    setDetailsDialog({ postId, type })
    if (type === 'comments') {
      setDialogComment('')
      void handleLoadComments(postId)
    } else {
      void handleLoadLikes(postId)
    }
  }

  const handleAddComment = async (postId, comment) => {
    const temporaryId = `pending-${Date.now()}`
    const optimisticComment = {
      _id: temporaryId,
      comment,
      userId: { username },
      createdAt: new Date().toISOString(),
      pending: true,
    }
    setCommentErrors((current) => ({ ...current, [postId]: '' }))
    setCommentsByPost((current) => ({
      ...current,
      [postId]: [...(current[postId] ?? []), optimisticComment],
    }))
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post._id === postId
          ? { ...post, commentsCount: (post.commentsCount ?? 0) + 1 }
          : post,
      ),
    )

    try {
      const result = await createPostComment({ postId, comment })
      setCommentsByPost((current) => ({
        ...current,
        [postId]: (current[postId] ?? []).map((item) =>
          item._id === temporaryId
            ? { ...item, _id: result.commentId, pending: false }
            : item,
        ),
      }))
    } catch (error) {
      setCommentsByPost((current) => ({
        ...current,
        [postId]: (current[postId] ?? []).filter(
          (item) => item._id !== temporaryId,
        ),
      }))
      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post._id === postId
            ? {
                ...post,
                commentsCount: Math.max(0, (post.commentsCount ?? 1) - 1),
              }
            : post,
        ),
      )
      setCommentErrors((current) => ({
        ...current,
        [postId]: errorMessage(error, 'Could not add your comment. Please try again.'),
      }))
    }
  }

  const handleDialogCommentSubmit = (event) => {
    event.preventDefault()
    const comment = dialogComment.trim()
    if (!comment || detailsDialog?.type !== 'comments') return

    setDialogComment('')
    void handleAddComment(detailsDialog.postId, comment)
  }

  const handleSignOut = async () => {
    setSigningOut(true)
    try {
      await onSignOut()
      setProfileMenuAnchor(null)
    } catch (error) {
      setFeedError(errorMessage(error, 'Could not sign out. Please try again.'))
    } finally {
      setSigningOut(false)
    }
  }

  const openComposer = () => setPage('create')

  return (
    <Box
      sx={{
        minHeight: '100vh',
        pb: { xs: 10, md: 5 },
        background:
          'radial-gradient(ellipse at 51% -18%, rgba(37,131,255,.09), transparent 35%), #090e1b',
      }}
    >
      <Box
        component="header"
        sx={{
          position: 'sticky',
          zIndex: 10,
          top: 0,
          borderBottom: '1px solid rgba(154,165,186,.12)',
          bgcolor: 'rgba(9,14,27,.88)',
          backdropFilter: 'blur(18px)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            width: 'min(1280px, 100%)',
            height: { xs: 66, sm: 76 },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 1, sm: 3 },
            mx: 'auto',
            px: { xs: 2, sm: 3.5 },
          }}
        >
          <Brand />
          <Stack direction="row" spacing={{ xs: 0.25, sm: 1 }} sx={{ alignItems: 'center' }}>
            <Button
              variant="contained"
              startIcon={<AddRounded />}
              onClick={openComposer}
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Create post
            </Button>
            <IconButton
              aria-label={`Profile menu for ${username}`}
              aria-haspopup="menu"
              aria-expanded={Boolean(profileMenuAnchor)}
              onClick={(event) =>
                setProfileMenuAnchor((current) =>
                  current ? null : event.currentTarget,
                )
              }
              sx={{ p: 0 }}
            >
              <Avatar sx={{ width: 34, height: 34, bgcolor: '#2583ff', fontSize: 13 }}>
                {userInitials}
              </Avatar>
            </IconButton>
          </Stack>
        </Box>
      </Box>
      <Menu
        anchorEl={profileMenuAnchor}
        open={Boolean(profileMenuAnchor)}
        onClose={() => setProfileMenuAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={handleSignOut} disabled={signingOut}>
          <LogoutRounded fontSize="small" sx={{ mr: 1.25 }} />
          {signingOut ? 'Signing out…' : 'Sign out'}
        </MenuItem>
      </Menu>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: '190px minmax(0, 1fr)',
            lg: '205px minmax(0, 760px)',
          },
          alignItems: 'start',
          justifyContent: 'center',
          gap: { xs: 0, md: 3 },
          width: '100%',
          maxWidth: { xs: '100%', md: 940, lg: 1050 },
          mx: 'auto',
          px: { xs: 2, md: 3 },
          py: { xs: 3, md: 4 },
        }}
      >
        <Box
          component="aside"
          sx={{
            position: 'sticky',
            top: 108,
            display: { xs: 'none', md: 'block' },
            pt: 1,
          }}
        >
          <Button
            fullWidth
            startIcon={<HomeRounded />}
            onClick={() => setPage('feed')}
            sx={{
              minHeight: 47,
              justifyContent: 'flex-start',
              px: 1.75,
              color: page === 'feed' ? '#5da3ff' : '#aab4c7',
              bgcolor: page === 'feed' ? 'rgba(37,131,255,.12)' : 'transparent',
            }}
          >
            Home
          </Button>
          <Button
            fullWidth
            variant="contained"
            startIcon={<AddRounded />}
            onClick={openComposer}
            sx={{ mt: 3, py: 1.3 }}
          >
            Create a post
          </Button>
        </Box>

        <Box component="main" sx={{ minWidth: 0, pt: { xs: 0, md: 1 } }}>
          {page === 'create' ? (
            <PostComposer
              username={username}
              userInitials={userInitials}
              onCancel={() => setPage('feed')}
              onSubmit={handleCreatePost}
            />
          ) : (
            <>
              <Stack
                direction="row"
                sx={{
                  minHeight: 65,
                  mb: 2.5,
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Typography
                    variant="h4"
                    sx={{ fontSize: { xs: 27, sm: 34 }, fontWeight: 800, letterSpacing: '-.05em' }}
                  >
                    Your feed
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                    A little inspiration for your day, {firstName}.
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  startIcon={<AddRounded />}
                  onClick={openComposer}
                  sx={{ display: { xs: 'inline-flex', md: 'none' } }}
                >
                  Post
                </Button>
              </Stack>

              {feedError && (
                <Alert severity="error" onClose={() => setFeedError('')}>
                  {feedError}
                </Alert>
              )}

              <Paper
                elevation={0}
                role="button"
                tabIndex={0}
                onClick={openComposer}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') openComposer()
                }}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  my: 2.25,
                  p: { xs: 1.5, sm: 2 },
                  border: '1px solid rgba(154,165,186,.14)',
                  borderRadius: '18px',
                  bgcolor: '#111a2c',
                  cursor: 'pointer',
                  transition: 'border-color 150ms ease, transform 150ms ease',
                  '&:hover': {
                    borderColor: 'rgba(37,131,255,.55)',
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                <Avatar sx={{ width: 42, height: 42, bgcolor: '#2583ff' }}>
                  {userInitials}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography color="text.secondary">What&apos;s on your mind?</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Share something with your community
                  </Typography>
                </Box>
                <IconButton color="primary" aria-label="Create a post">
                  <SendRounded />
                </IconButton>
              </Paper>

              {postsLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                  <CircularProgress />
                </Box>
              ) : posts.length === 0 ? (
                <Paper
                  elevation={0}
                  sx={{ ...cardSx, px: 3, py: 5, textAlign: 'center' }}
                >
                  <Typography fontWeight={700}>Your feed is just getting started</Typography>
                  <Typography color="text.secondary" sx={{ mt: 0.75 }}>
                    Create a post to share something with your community.
                  </Typography>
                  <Button variant="contained" onClick={openComposer} sx={{ mt: 2 }}>
                    Create a post
                  </Button>
                </Paper>
              ) : (
                <Stack spacing={2}>
                  {posts.map((post) => (
                    <PostCard
                      key={post._id}
                      post={post}
                      onLike={handleLike}
                      onOpenDetails={handleOpenDetails}
                      isLikePending={pendingLikes.has(post._id)}
                    />
                  ))}
                </Stack>
              )}
            </>
          )}
        </Box>
      </Box>

      <Paper
        component="nav"
        elevation={10}
        sx={{
          position: 'fixed',
          zIndex: 20,
          right: 0,
          bottom: 0,
          left: 0,
          display: { xs: 'flex', sm: 'none' },
          height: 68,
          alignItems: 'center',
          justifyContent: 'space-around',
          px: 1,
          pt: 0.5,
          pb: 'max(4px, env(safe-area-inset-bottom))',
          borderTop: '1px solid rgba(154,165,186,.16)',
          borderRadius: '16px 16px 0 0',
          bgcolor: 'rgba(12,19,34,.96)',
          backdropFilter: 'blur(15px)',
        }}
      >
        {[
          { label: 'Home', icon: <HomeRounded />, onClick: () => setPage('feed') },
          { label: 'Explore', icon: <ExploreOutlined /> },
        ].map((item) => (
          <Button
            key={item.label}
            onClick={item.onClick}
            sx={{
              display: 'flex',
              minWidth: 52,
              flexDirection: 'column',
              gap: 0.25,
              p: 0.6,
              color: item.label === 'Home' && page === 'feed' ? '#5da3ff' : '#8995aa',
              '& svg': { fontSize: 21 },
              '& .MuiTypography-root': { fontSize: 9 },
            }}
          >
            {item.icon}
            <Typography variant="caption">{item.label}</Typography>
          </Button>
        ))}
        <IconButton
          onClick={openComposer}
          aria-label="Create post"
          sx={{
            width: 44,
            height: 44,
            color: '#fff',
            bgcolor: '#2583ff',
            boxShadow: '0 5px 15px rgba(37,131,255,.32)',
            '&:hover': { bgcolor: '#126be2' },
            '& svg': { fontSize: 27 },
          }}
        >
          <AddRounded />
        </IconButton>
        {[
          { label: 'Inbox', icon: <ChatBubbleOutlineRounded /> },
        ].map((item) => (
          <Button
            key={item.label}
            sx={{
              display: 'flex',
              minWidth: 52,
              flexDirection: 'column',
              gap: 0.25,
              p: 0.6,
              color: '#8995aa',
              '& svg': { fontSize: 21 },
              '& .MuiTypography-root': { fontSize: 9 },
            }}
          >
            {item.icon}
            <Typography variant="caption">{item.label}</Typography>
          </Button>
        ))}
        <Stack
          spacing={0.25}
          sx={{ minWidth: 52, alignItems: 'center', color: '#8995aa' }}
        >
          <Avatar sx={{ width: 22, height: 22, bgcolor: '#2583ff', fontSize: 10 }}>
            {userInitials}
          </Avatar>
          <Typography variant="caption" sx={{ fontSize: 9 }}>
            Profile
          </Typography>
        </Stack>
      </Paper>

      <Dialog
        open={Boolean(detailsDialog)}
        onClose={() => setDetailsDialog(null)}
        fullWidth
        maxWidth="sm"
        aria-labelledby="post-details-title"
        PaperProps={{
          sx: {
            border: '1px solid rgba(154,165,186,.16)',
            borderRadius: '18px',
            bgcolor: '#111a2c',
          },
        }}
      >
        <DialogTitle
          id="post-details-title"
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          {detailsDialog?.type === 'likes' ? 'People who liked this post' : 'Comments'}
          <IconButton
            aria-label="Close dialog"
            onClick={() => setDetailsDialog(null)}
            size="small"
          >
            <CloseRounded />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(154,165,186,.12)' }}>
          {detailsDialog?.type === 'likes' ? (
            loadingLikes[detailsDialog.postId] ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress size={26} />
              </Box>
            ) : likesErrors[detailsDialog.postId] ? (
              <Alert severity="error">{likesErrors[detailsDialog.postId]}</Alert>
            ) : (likesByPost[detailsDialog.postId] ?? []).length === 0 ? (
              <Typography color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
                No one has liked this post yet.
              </Typography>
            ) : (
              <Stack spacing={1.5}>
                {(likesByPost[detailsDialog.postId] ?? []).map((likedUser) => {
                  const likedUsername = likedUser.username || 'Postly user'
                  return (
                    <Stack
                      key={likedUser._id || likedUsername}
                      direction="row"
                      spacing={1.25}
                      sx={{ alignItems: 'center' }}
                    >
                      <Avatar sx={{ width: 38, height: 38, bgcolor: '#5579bc' }}>
                        {likedUsername.slice(0, 2).toUpperCase()}
                      </Avatar>
                      <Typography fontWeight={650}>{likedUsername}</Typography>
                    </Stack>
                  )
                })}
              </Stack>
            )
          ) : (
            <>
              {loadingComments[detailsDialog?.postId] ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                  <CircularProgress size={26} />
                </Box>
              ) : commentErrors[detailsDialog?.postId] ? (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {commentErrors[detailsDialog.postId]}
                </Alert>
              ) : (commentsByPost[detailsDialog?.postId] ?? []).length === 0 ? (
                <Typography color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
                  No comments yet. Start the conversation.
                </Typography>
              ) : (
                <Stack spacing={1.5} sx={{ mb: 2 }}>
                  {(commentsByPost[detailsDialog?.postId] ?? []).map((comment) => {
                    const commenter = comment.userId?.username || username
                    return (
                      <Stack
                        key={comment._id}
                        direction="row"
                        spacing={1.25}
                        sx={{ alignItems: 'flex-start' }}
                      >
                        <Avatar sx={{ width: 34, height: 34, bgcolor: '#397e92', fontSize: 12 }}>
                          {commenter.slice(0, 2).toUpperCase()}
                        </Avatar>
                        <Box
                          sx={{
                            flex: 1,
                            px: 1.5,
                            py: 1,
                            borderRadius: '12px',
                            bgcolor: 'rgba(255,255,255,.04)',
                          }}
                        >
                          <Typography variant="caption" fontWeight={750}>
                            {commenter}
                            {comment.pending ? ' · Posting…' : ''}
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 0.25, whiteSpace: 'pre-wrap' }}>
                            {comment.comment}
                          </Typography>
                        </Box>
                      </Stack>
                    )
                  })}
                </Stack>
              )}
              <Box
                component="form"
                onSubmit={handleDialogCommentSubmit}
                sx={{ display: 'flex', gap: 1, mt: 1 }}
              >
                <TextField
                  fullWidth
                  size="small"
                  value={dialogComment}
                  onChange={(event) => setDialogComment(event.target.value)}
                  placeholder="Write a comment..."
                  inputProps={{ maxLength: 500, 'aria-label': 'Write a comment' }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  disabled={
                    !dialogComment.trim() ||
                    loadingComments[detailsDialog?.postId]
                  }
                  sx={{ minWidth: 74 }}
                >
                  Send
                </Button>
              </Box>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  )
}

export default FeedScreen
