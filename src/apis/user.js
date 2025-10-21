import http from '@/utils/request.js'

export const loginAPI = ({account, password}) => {
  return http.post('/login', {account, password})
}
export const getLikeListAPI = ({ limit = 4}) => {
  return http({
    url: '/goods/relevant',
    params: {
      limit,
    }
  })
}
