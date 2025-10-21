import http from '@/utils/request.js'

/**
 * 获取结算信息
 */
export const getCheckInfoAPI = () => {
  return http({
    method: 'GET',
    url: '/member/order/pre'
  });
}

export const createOrderAPI = (data) => {
  return http({
    method: 'POST',
    url: '/member/order',
    data
  })
}
