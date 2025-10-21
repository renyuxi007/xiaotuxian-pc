import http from '@/utils/request.js'

/**
 * @description: 获取分类数据
 * @param {*} id 分类id
 * @return {*}
 */
export const getCategoryAPI = (id) => {
  return http({
    method: 'GET',
    url: '/category',
    params: {
      id
    }
  })
}
