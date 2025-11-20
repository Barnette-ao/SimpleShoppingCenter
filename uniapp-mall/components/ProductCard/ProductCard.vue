<template>
  <view class="product-card" @click="handleClick">
    <image :src="product.image" class="product-image" mode="aspectFill"></image>
    <view class="product-info">
      <text class="product-name">{{ product.name }}</text>
      <text class="product-desc">{{ product.description }}</text>
      <view class="product-footer">
        <text class="product-price">¥{{ product.price }}</text>
        <button v-if="showButton" class="product-btn" @click.stop="handleButtonClick">
          {{ buttonText }}
        </button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    },
    showButton: {
      type: Boolean,
      default: true
    },
    buttonText: {
      type: String,
      default: '查看详情'
    }
  },
  
  methods: {
    handleClick() {
      this.$emit('click', this.product)
    },
    
    handleButtonClick() {
      this.$emit('button-click', this.product)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../../styles/variables.scss';
@import '../../styles/mixins.scss';

.product-card {
  @include product-card;
  width: 340rpx;
}

.product-image {
  width: 100%;
  height: 240rpx;
  border-radius: $border-radius-md $border-radius-md 0 0;
}

.product-info {
  padding: $spacing-md;
}

.product-name {
  font-size: $font-size-md;
  color: $text-color-primary;
  font-weight: bold;
  margin-bottom: $spacing-xs;
  @include text-ellipsis(1);
}

.product-desc {
  font-size: $font-size-sm;
  color: $text-color-secondary;
  margin-bottom: $spacing-md;
  @include text-ellipsis(1);
}

.product-footer {
  @include flex-between;
  align-items: center;
}

.product-price {
  font-size: $font-size-lg;
  color: $danger-color;
  font-weight: bold;
}

.product-btn {
  @include button-style;
  font-size: $font-size-sm;
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-sm;
}
</style>