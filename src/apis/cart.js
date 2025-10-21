// 封装购物车相关接口
import http from '@/utils/request.js'

// 获取最新购物车列表
export const getNewCartListAPI = () => {
  return http.get('/member/cart')
}
// 加入购物车
export const insetCartAPI = (data) => {
  return http({
    method: 'POST',
    url: '/member/cart',
    data
  })
}
// 删除购物车
export const delCartAPI = (ids) => {
  return http({
    method: "DELETE",
    url: '/member/cart',
    data: {
      ids
    }
  })
}
