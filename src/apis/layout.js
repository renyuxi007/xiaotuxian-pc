import http from '../utils/request.js'

export function getHeadCategoryAPI(){
  return http.get('/home/category/head');
}
