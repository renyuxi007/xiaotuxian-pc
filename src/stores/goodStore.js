import {defineStore} from "pinia";
import { ref } from 'vue'

export const useGoodStore  = defineStore('goodStore', () => {
  const goodInfo = ref({});
  const setGoodInfo = (info) => {
    goodInfo.value = info;
  }
  const getGoodInfo = () => {
    return goodInfo.value;
  }
  const clearGoodInfo = () => {
    goodInfo.value = {};
  }
  return {
    getGoodInfo,
    setGoodInfo,
    clearGoodInfo,
  }
},{
  persist: true,
  }
)
