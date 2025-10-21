<script setup>
  defineProps({
    title: {
      type: String,
      required: true,
      default: ''
    },
    subtitle: {
      type: String,
      default: ''
    }
  })
</script>

<template>
  <div class="home-panel">
    <div class="container">
      <div class="head">
<!--        主标题和副标题-->
        <h3>
          {{ title }} <small>{{ subtitle }}</small>
        </h3>
      </div>
<!--      主题内容区域-->
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
  .home-panel {
    background: #fff;
    .head{
      padding: 40px 0;
      display: flex;
      align-items: flex-end;
      h3{
        // flex: 1 = flex-grow: 1; flex-shrink: 1; flex-basis: 0;
        // grow: 1 → 能扩展，占用剩余空间
        // shrink: 1 → 空间不足时，允许缩小
        // basis: 0 → 初始宽度是 0
        flex: 1;
        font-size: 32px;
        font-weight: normal;
        margin-left: 6px;
        height: 35px;
        line-height: 35px;
        small{
          font-size: 16px;
          color: #999;
          margin-left: 20px;
        }
      }
    }
  }
</style>
