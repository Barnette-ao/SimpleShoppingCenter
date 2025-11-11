import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // 状态
  const cartItems = ref([])

  // 计算属性
  const cartCount = computed(() => {
    return cartItems.value.reduce((total, item) => total + item.quantity, 0)
  })

  const selectedItems = computed(() => {
    return cartItems.value.filter(item => item.selected)
  })

  const totalPrice = computed(() => {
    return selectedItems.value.reduce((total, item) => {
      return total + parseFloat(item.price) * item.quantity
    }, 0).toFixed(2)
  })

  const allSelected = computed(() => {
    return cartItems.value.length > 0 && cartItems.value.every(item => item.selected)
  })

  // 初始化（从localStorage加载）
  const init = () => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      try {
        cartItems.value = JSON.parse(savedCart)
      } catch (error) {
        console.error('解析购物车数据失败:', error)
        cartItems.value = []
      }
    }
  }

  // 保存到localStorage
  const saveToStorage = () => {
    localStorage.setItem('cart', JSON.stringify(cartItems.value))
  }

  // 添加商品到购物车
  const addToCart = (product, quantity = 1) => {
    const existingItem = cartItems.value.find(item => item.id === product.id)
    
    if (existingItem) {
      // 商品已存在，增加数量
      existingItem.quantity += quantity
      if (existingItem.quantity > product.stock) {
        existingItem.quantity = product.stock
      }
    } else {
      // 新商品
      cartItems.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
        quantity: quantity,
        selected: true
      })
    }
    
    saveToStorage()
  }

  // 更新商品数量
  const updateQuantity = (productId, quantity) => {
    const item = cartItems.value.find(item => item.id === productId)
    if (item) {
      item.quantity = Math.max(1, Math.min(quantity, item.stock))
      saveToStorage()
    }
  }

  // 删除商品
  const removeItem = (productId) => {
    const index = cartItems.value.findIndex(item => item.id === productId)
    if (index > -1) {
      cartItems.value.splice(index, 1)
      saveToStorage()
    }
  }

  // 切换商品选中状态
  const toggleSelect = (productId) => {
    const item = cartItems.value.find(item => item.id === productId)
    if (item) {
      item.selected = !item.selected
      saveToStorage()
    }
  }

  // 全选/取消全选
  const toggleSelectAll = () => {
    const selectAll = !allSelected.value
    cartItems.value.forEach(item => {
      item.selected = selectAll
    })
    saveToStorage()
  }

  // 清空购物车
  const clearCart = () => {
    cartItems.value = []
    saveToStorage()
  }

  return {
    cartItems,
    cartCount,
    selectedItems,
    totalPrice,
    allSelected,
    init,
    addToCart,
    updateQuantity,
    removeItem,
    toggleSelect,
    toggleSelectAll,
    clearCart
  }
})
