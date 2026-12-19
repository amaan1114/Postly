import axiosInstance from '../../axios.ts'

export const signUpUser = async ({ username, email, password }) => {
  const response = await axiosInstance.post('/users/signup', {
    username,
    email,
    password,
  })

  return response.data.data
}

export const signInUser = async ({ userEmail, userName, password }) => {
  const response = await axiosInstance.post('/users/signin', {
    ...(userEmail ? { userEmail } : { userName }),
    password,
  })

  return response.data.data
}

export const signOutUser = async () => {
  const response = await axiosInstance.post('/users/signout')
  return response.data.data
}

export const refreshAccessToken = async () => {
  const response = await axiosInstance.post('/users/refresh')
  return response.data.data
}

export const getCurrentUser = async () => {
  const response = await axiosInstance.get('/users/me')
  return response.data.data
}
