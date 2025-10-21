import http from '@/utils/request.js'

export const getOrderAPI = (id) => {
  return http({
    url: `/member/order/${id}`,
  })
}
