// 封装购物车模块

import {defineStore} from 'pinia'
import {ref, computed} from 'vue'
import {delCartAPI, getNewCartListAPI, insetCartAPI} from '@/apis/cart'
import {useUserStore} from "@/stores/userStore.js";
export const useCartStore = defineStore('cart', () => {
  const userStore = useUserStore()
  const isLogin = computed(() => !!userStore.userInfo.token)
  // 1. 定义state - cartList
  const cartList = ref([])
  // 2. 定义action
  const updateNewList = async () => {
    const { result } = await getNewCartListAPI()
    cartList.value = result
    console.log(cartList)
  }
  const addCart = async (goods) => {
    const { skuId, count } = goods
    // 登录
    if(isLogin.value){
      // 登录之后的加入购物车逻辑
      await insetCartAPI({skuId, count})
      await updateNewList();
    }else{
      // 未登录
      // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
      const item = cartList.value.find((item) => goods.skuId === item.skuId)
      if (item) {
        // 找到了
        item.count++
      } else {
        // 没找到
        cartList.value.push(goods)
      }
    }
  }
  const delCart = async (skuId) => {
    if(isLogin.value){
      await delCartAPI([skuId])
      await updateNewList()
    }else{
      // 思路：1. 找到要删除项的下标值 - splice 2. 使用数组的过滤方法 - filter
      const idx = cartList.value.findIndex(item => skuId === item.skuId)
      cartList.value.splice(idx, 1)
    }
  }
  const singleCheck = (skuId, selected) => {
    // 通过skuId找到要修改的那一项 然后把他的selected修改为传过来的selected
    const item = cartList.value.find((item) => item.skuId === skuId)
    item.selected = selected
  }
  const allCheck = (selected) => {
    // 把cartList中的每一项的selected都设置成当前的全选框状态
    cartList.value.forEach(item => item.selected = selected)
  }
  // 3. 计算属性
  // 3.1 总的数量 所有项的count之和
  const allCount = computed(() => {
    return cartList.value.reduce((a, c) => a + c.count, 0)
  })
  // 3.2 总价 所有项的 count * price之和
  const allPrice = computed(() => {
    return cartList.value.reduce((a, c) => a + c.count * c.price, 0)
  })
  const isAll = computed(() => {
    return cartList.value.every(item => item.selected)
  })
  const selectedCount = computed(() => {
    return cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0)
  })
  const selectedPrice = computed(() => {
    return cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count * c.price, 0)
  })
  return {
    updateNewList,
    cartList,
    addCart,
    delCart,
    singleCheck,
    allCheck,
    allCount,
    allPrice,
    isAll,
    selectedCount,
    selectedPrice,
  }
}, {
  persist: true,
})
