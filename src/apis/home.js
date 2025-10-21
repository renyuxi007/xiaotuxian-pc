import http from '@/utils/request.js'

export const getBannerAPI= (params = {}) => {
  // 默认为1 商品为2
  const { distributionSite = '1' } = params
  return http({
    method: "GET",
    url: "/home/banner",
    params: {
      distributionSite
    }
  })
}

export const getNewAPI = () => {
  return http.get('/home/new')
}

export const getHotAPI = () => {
  return http.get('home/hot')
}

export const getGoodsAPI = () => {
  return http.get('/home/goods')
}
