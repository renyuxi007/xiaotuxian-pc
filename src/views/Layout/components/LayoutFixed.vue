<script setup>
  import LayoutHeaderUI from "@/views/Layout/components/LayoutHeaderUI.vue";
  import { useScroll } from "@vueuse/core"
  const { y } = useScroll(window)
</script>

<template>
  <div class="app-header-sticky" :class="{show: y > 78}">
    <div class="container">
      <RouterLink class="logo" to="/"/>
<!--      导航区域-->
      <LayoutHeaderUI/>
      <div class="right">
        <RouterLink to="/">品牌</RouterLink>
        <RouterLink to="/">专题</RouterLink>
      </div>
    </div>

  </div>
</template>

<style scoped lang="scss">
  .app-header-sticky {
    width: 100vw; // 设置为视口的宽度，防止dialog修改body的时候导致导航栏抖动
    height: 80px;
    position: fixed;
    left: 0;
    top: 0;
    z-index: 999;
    background-color: #ffffff;
    border-bottom: 1px solid #e4e4e4;
    // 此处为关键样式！！！
    // 状态一：往上平移自身高度 + 完全透明
    transform: translateY(-100%);
    // transition 必须写在 被改变属性的元素 上。
    transition: all 0.3s linear;
    opacity: 0;
    // 状态二：移除平移 + 完全不透明
    &.show {
      transform: none;
      opacity: 1;
    }

    .container {
      display: flex;
      align-items: center;
    }

    .logo {
      width: 200px;
      height: 80px;
      background: url("@/assets/images/logo.png") no-repeat right 2px;
      background-size: 160px auto;
    }

    .right {
      width: 220px;
      display: flex;
      text-align: center;
      padding-left: 40px;
      border-left: 2px solid $xtxColor;

      a {
        width: 38px;
        margin-right: 40px;
        font-size: 16px;
        line-height: 1;

        &:hover {
          color: $xtxColor;
        }
      }
    }
  }

</style>
