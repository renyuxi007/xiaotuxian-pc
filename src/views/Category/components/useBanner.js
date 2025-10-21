// 封装banner轮播图相关的业务代码
import { ref, onMounted} from "vue";
import { getBannerAPI } from "@/apis/home.js";

export function useBanner() {
  const bannerList = ref([]);
  const getBanner = async () => {
    const { result } = await getBannerAPI({
      distributionSite: '2'
    });
    bannerList.value = result;
  }
  onMounted(() => {
    getBanner();
  })
  return {
    bannerList,
  }
}
