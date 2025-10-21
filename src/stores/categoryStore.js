import { ref } from 'vue';
import { defineStore } from "pinia";
import { getHeadCategoryAPI } from "@/apis/layout.js";

export const useCategoryStore = defineStore('category', () => {
  // 导航列表的数据管理
  // state 导航列表数据
  const categoryList = ref([]);

  // action 获取导航数据的方法
  const getHeadCategory = async () => {
    const {result} = await getHeadCategoryAPI();
    categoryList.value = result;
  }

  return {
    categoryList,
    getHeadCategory,
  }
})
