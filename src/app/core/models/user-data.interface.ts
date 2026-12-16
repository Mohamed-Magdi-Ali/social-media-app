export interface UserData {
  success: boolean
  message: string
  data: UserDataResponse
}

export interface UserDataResponse {
  token: string
  tokenType: string
  expiresIn: string
  user: UserInfo
}

export interface UserInfo {
  _id: string
  name: string
  username: string
  email: string
  photo: string
  cover: string
}

