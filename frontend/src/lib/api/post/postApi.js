import axiosInstance from '../../axios.ts'

export const getPosts = async () => {
  const response = await axiosInstance.get('/posts')
  return response.data.data
}

export const createPost = async ({ text }) => {
  const response = await axiosInstance.post('/posts', { text })
  return response.data.data
}

export const getPostComments = async (postId) => {
  const response = await axiosInstance.get(
    `/posts/${encodeURIComponent(postId)}/comments`,
  )
  return response.data.data
}

export const createPostComment = async ({ postId, comment }) => {
  const response = await axiosInstance.post(
    `/posts/${encodeURIComponent(postId)}/comments`,
    { comment },
  )
  return response.data.data
}

export const togglePostLike = async (postId) => {
  const response = await axiosInstance.post(
    `/posts/${encodeURIComponent(postId)}/like`,
  )
  return response.data.data
}

export const getPostLikes = async (postId) => {
  const response = await axiosInstance.get(
    `/posts/${encodeURIComponent(postId)}/likes`,
  )
  return response.data.data
}
