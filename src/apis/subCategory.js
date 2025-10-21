import http from '@/utils/request.js'

export const getCategoryFilterAPI = (id) => {
  return http({
    method: 'GET',
    url: '/category/sub/filter',
    params: {
      id
    }
  })
}
/**
 * @description: 获取导航数据
 * @data {
           categoryId: 1005000 ,
           page: 1,
           pageSize: 20,
           sortField: 'publishTime' | 'orderNum' | 'evaluateNum'
         }
 * @return {*}
 */
export const getSubCategoryAPI = (data) => {
  return http({
    method: 'POST',
    url: '/category/goods/temporary',
    data
  })
}
