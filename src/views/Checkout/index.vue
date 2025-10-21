<script setup>
import { ref, onMounted, toRaw} from 'vue'
import { createOrderAPI, getCheckInfoAPI } from "@/apis/checkout.js";
import { useRouter, useRoute } from "vue-router";
import { useCartStore } from "@/stores/cartStore.js";
import { useGoodStore } from "@/stores/goodStore.js";

const cartStore = useCartStore();
const goodStore = useGoodStore();
const router = useRouter();
const route = useRoute();
const goodId = route.params.id;

const showDialog = ref(false);// 是否显示切换地址弹出框
const activeAddress = ref({});// 切换地址
const checkInfo = ref({}); // 订单对象
const curAddress = ref({}); // 地址对象

const getCheckInfo = async () => {
  const { result } = await getCheckInfoAPI();
  if(goodId){
    const good = toRaw(goodStore.getGoodInfo());
    console.log(good);
    result.goods = [];
    result.goods.push(good);
    result.summary.discountPrice = 0;
    result.summary.goodsCount = 1;
    result.summary.postFee = 5; // 邮费
    result.summary.totalPayPrice = Number(good.price) + 5   // 数字
    result.summary.totalPrice = Number(good.price)          // 数字
    goodStore.clearGoodInfo();
  }
  console.log('checkInfo', result);
  checkInfo.value = result;
  // 以下逻辑是获取到收获地址列表，并将默认地址显示在第一个
  const idx = checkInfo.value.userAddresses.findIndex(item => item.isDefault === 0 );
  const activeItem = checkInfo.value.userAddresses[idx];
  let newArr = checkInfo.value.userAddresses.filter(i => i.id !== activeItem.id);
  newArr.unshift(activeItem);
  checkInfo.value.userAddresses = newArr;
  activeAddress.value = activeItem;
  curAddress.value = activeItem;
}

onMounted(() => {
  getCheckInfo()
})

const switchAddress = (item) => {
  activeAddress.value = item;
}
const confirm = () => {
  curAddress.value = activeAddress.value;
  showDialog.value = false;
}

// 创建订单
const createOrder = async () => {
  console.log({
    deliveryAddress: 1,
    payType: 1,
    payChannel: 1,
    buyerMessage: '',
    goods: checkInfo.value.goods.map(item => ({
      skuId: item.skuId,
      count: item.count
    })),
    addressId: curAddress.value.id
  })
  const res = await createOrderAPI({
    deliveryAddress: 1,
    payType: 1,
    payChannel: 1,
    buyerMessage: '',
    goods: checkInfo.value.goods.map(item => ({
      skuId: item.skuId,
      count: item.count
    })),
    addressId: curAddress.value.id
  });
  const orderId = res.result.id;
  await router.push({
    path: '/pay',
    query: {
      id: orderId,
    }
  });
  // 更新购物车
  await cartStore.updateNewList();
}
</script>

<template>
  <div class="xtx-pay-checkout-page">
    <div class="container">
      <div class="wrapper">
        <!-- 收货地址 -->
        <h3 class="box-title">收货地址</h3>
        <div class="box-body">
          <div class="address">
            <div class="text">
              <div class="none" v-if="!curAddress">您需要先添加收货地址才可提交订单。</div>
              <ul v-else>
                <li><span>收<i/>货<i/>人：</span>{{ curAddress.receiver }}</li>
                <li><span>联系方式：</span>{{ curAddress.contact }}</li>
                <li><span>收货地址：</span>{{ curAddress.fullLocation }} {{ curAddress.address }}
                </li>
              </ul>
            </div>
            <div class="action">
              <el-button size="large" @click="showDialog = true">切换地址</el-button>
              <el-button size="large" @click="addFlag = true">添加地址</el-button>
            </div>
          </div>
        </div>
        <!-- 商品信息 -->
        <h3 class="box-title">商品信息</h3>
        <div class="box-body">
          <table class="goods">
            <thead>
            <tr>
              <th width="520">商品信息</th>
              <th width="170">单价</th>
              <th width="170">数量</th>
              <th width="170">小计</th>
              <th width="170">实付</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="g in checkInfo.goods" :key="g.id">
              <td>
                <a href="javascript:void(0);" class="info">
                  <img :src="g.picture" alt="">
                  <div class="right">
                    <p>{{ g.name }}</p>
                    <p>{{ g.attrsText }}</p>
                  </div>
                </a>
              </td>
              <td>&yen;{{ g.price }}</td>
              <td>{{ g.count }}</td>
              <td>&yen;{{ g.totalPrice }}</td>
              <td>&yen;{{ g.totalPayPrice }}</td>
            </tr>
            </tbody>
          </table>
        </div>
        <!-- 配送时间 -->
        <h3 class="box-title">配送时间</h3>
        <div class="box-body">
          <a href="javascript:void(0);" class="my-btn active">不限送货时间：周一至周日</a>
          <a href="javascript:void(0);" class="my-btn">工作日送货：周一至周五</a>
          <a href="javascript:void(0);" class="my-btn">双休日、假日送货：周六至周日</a>
        </div>
        <!-- 支付方式 -->
        <h3 class="box-title">支付方式</h3>
        <div class="box-body">
          <a href="javascript:void(0);" class="my-btn active">在线支付</a>
          <a href="javascript:void(0);" class="my-btn">货到付款</a>
          <span style="color: #999">货到付款需付5元手续费</span>
        </div>
        <!-- 金额明细 -->
        <h3 class="box-title">金额明细</h3>
        <div class="box-body">
          <div class="total">
            <dl>
              <dt>商品件数：</dt>
              <dd>{{ checkInfo.summary?.goodsCount }}</dd>
            </dl>
            <dl>
              <dt>商品总价：</dt>
              <dd>{{ checkInfo.summary?.totalPrice.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>运<i></i>费：</dt>
              <dd>{{ checkInfo.summary?.postFee.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>应付总额：</dt>
              <dd>{{ checkInfo.summary?.totalPayPrice.toFixed(2) }}</dd>
            </dl>
          </div>
        </div>
        <!-- 提交订单 -->
        <div class="submit">
          <el-button type="primary" size="large" @click="createOrder">提交订单</el-button>
        </div>
      </div>
    </div>
  </div>
  <!-- 切换地址 -->
  <el-dialog v-model="showDialog" title="切换收获地址" width="30%" center>
    <div class="addressWrapper">
      <div class="text item"
           v-for="item in checkInfo.userAddresses"
           :key="item.id"
           :class="{ active: activeAddress.id === item.id }"
           @click="switchAddress(item)"
           :modal-append-to-body="false"
      >
        <ul>
          <li><span>收<i/>货<i/>人</span>{{ item.receiver }}</li>
          <li><span>联系方式：</span>{{ item.contact }}</li>
          <li><span>收货地址：</span>{{ item.fullLocation + item.address}}</li>
        </ul>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="confirm">确定</el-button>
      </span>
    </template>
  </el-dialog>
  <!-- 添加地址 -->
</template>
<style scoped lang="scss">
@use "sass:color";
.xtx-pay-checkout-page {
  margin-top: 20px;

  .wrapper {
    background: #ffffff;
    padding: 0 20px;

    .box-title {
      font-size: 16px;
      font-weight: normal;
      padding-left: 10px;
      line-height: 70px;
      border-bottom: 1px solid #f5f5f5;
    }

    .box-body {
      padding: 20px 0;
    }
  }
}

.address {
  border: 1px solid #f5f5f5;
  display: flex;
  align-items: center;

  .text {
    flex: 1;
    min-height: 90px;
    display: flex;
    align-items: center;

    .none {
      line-height: 90px;
      color: #999;
      text-align: center;
      width: 100%;
    }

    > ul {
      flex: 1;
      padding: 20px;

      li {
        line-height: 30px;

        span {
          color: #999;
          margin-right: 5px;

          > i {
            width: 0.5em;
            display: inline-block;
          }
        }
      }
    }
    > a {
      color: $xtxColor;
      width: 160px;
      text-align: center;
      height: 90px;
      line-height: 90px;
      border-right: 1px solid #f5f5f5;
    }
  }
  .action {
    width: 420px;
    text-align: center;

    .btn {
      width: 140px;
      height: 46px;
      line-height: 44px;
      font-size: 14px;

      &:first-child {
        margin-right: 10px;
      }
    }
  }
}
.goods{
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;
  .info{
    display: flex;
    text-align: left;
    img {
      width: 70px;
      height: 70px;
      margin-right: 20px;
    }
    .right{
      line-height: 24px;
      p{
        &:last-child{
          color: #999;
        }
      }
    }
  }
  tr{
    th{
      background: #f5f5f5;
      font-weight: normal;
    }
    td,th{
      text-align: center;
      padding: 20px;
      border-bottom: 1px solid #f5f5f5;
      &:first-child{
        border-left: 1px solid #f5f5f5;
      }
      &:last-child{
        border-right: 1px solid red;
      }
    }
  }
}
.my-btn{
  width: 228px;
  height: 50px;
  border: 1px solid #e4e4e4;
  text-align: center;
  line-height: 48px;
  margin-right: 25px;
  color: #666666;
  display: inline-block;
  &.active,&:hover{
    border-color: $xtxColor;
  }
}
.total{
  dl{
    display: flex;
    justify-content: flex-end;
    line-height: 50px;
    &:last-child{
      dd{
        color: $priceColor;
        font-weight: bold;
      }
    }
    dt{
      i{
        display: inline-block;
        width: 2em;
      }
    }
    dd{
      width: 240px;
      text-align: right;
      padding-right: 70px;
      &.price{
        font-size: 20px;
        color: $priceColor;
      }
    }
  }
}
.submit{
  text-align: right;
  padding: 60px;
  border-top: 1px solid #f5f5f5;
}
.addressWrapper{
  height: 550px;
  overflow-y: scroll;
}
.text{
  flex: 1;
  min-height: 90px;
  display: flex;
  align-items: center;
  &.item{
    border: 1px solid #f5f5f5;
    margin-bottom: 10px;
    cursor: pointer;
    &.active, &:hover{
      border-color: $xtxColor;
      /* 把原色和白色混合，达到提亮效果 */
      //background: mix($xtxColor,white,5%);
      // scale：拉向极值（0% 或 100%），越大越接近白色或黑色。
      // adjust：直接加减，幅度小，适合微调。
      //background: color.scale($xtxColor, $lightness: 90%);
      background: color.adjust($xtxColor, $lightness: 50%);
    }
    >ul{
      padding: 10px;
      font-size: 14px;
      line-height: 30px;
    }
  }
}
</style>
