<template>
    <view class="theme_view">
        <view class="top_box">
            <view class=""> 付款给:{{ Merchanttxt }} </view>
            <view class="color-666"> 地址：{{ addresstxt }} </view>
        </view>
        <view class="bot_box">
            <view class="title"> 支付金额</view>
            <view class="input_box">
                <text class="icon">¥</text>
                <input type="digit" class="input" placeholder-style="font-weight: 400;font-size: 32rpx;" autocomplete="off" focus placeholder="请输入金额" name="verify" :value="price" @input="search_input_blur_event" />
            </view>
            <view class="but" type="default" @click="onConfirm">付款</view>
        </view>
    </view>
</template>
<script>
    const app = getApp();
    export default {
        data() {
            return {
                theme_view: '商家付款',
                storeId: '',
                userId: '',
                Merchanttxt: '',
                addresstxt: '',
                openId: '',
                price: '',
                equipmentNo: ''
            };
        },

        async onLoad(params) {
            // 调用公共事件方法
            uni.getAuthCode({
                scopes: 'auth_user',
                success: (res) => {
                    const authCode = res.authCode;
                    // 在服务端获取用户信息
                    let than = this;
                    uni.request({
                        url: app.globalData.data.request_url + 'app-api/member/auth/ali-mini-app-login',
                        method: 'POST',
                        data: { code: authCode },
                        dataType: 'json',
												header:{
													'tenant-id':1
												},
                        success: (res) => {
                            than.setData({
                                openId: res.data.data,
                            });
                            this.init();
                        },
                        fail: () => {},
                    });
                },
                fail: (err) => {
                    console.log('my.getAuthCode 调用失败', err);
                },
            });
        },
        onShow() {
            
        },

        methods: {
            // 获取数据
            init() {
                const q = decodeURIComponent(app.globalData.data.qrCode);
                console.log(q);
                if (q) {
                    let data = q.split('?')[1]; // 参数
                    this.equipmentNo = data;
                    // let data2 = data.split('-'); //
                    // let MerchantStrs = data2[2].split('+');
                    // let addressStrs = data2[3].split('+');
                    // let Merchanttxt = this.utf8ArrayToString(new Uint8Array(MerchantStrs));
                    // let addresstxt = this.utf8ArrayToString(new Uint8Array(addressStrs));
                    // this.storeId = data2[0];
                    // this.userId = data2[1];
                    // this.Merchanttxt = Merchanttxt;
                    // this.addresstxt = addresstxt;
                    uni.request({
                        url: app.globalData.data.request_url + 'app-api/system/store-info/getStoreInfoByNo',
                        method: 'GET',
                        data: { equipmentNo: this.equipmentNo },
                        dataType: 'json',
                        header:{
                            'tenant-id':1
                        },
                        success: (res) => {
                            this.setData({
                                storeId : res.data.data.id,
                                Merchanttxt : res.data.data.storeName,
                                addresstxt : res.data.data.address,
                            });
                        },
                        fail: () => {},
                    });
                    
                }
            },

            // 手动实现的UTF-8解码函数
            utf8ArrayToString(uint8Array) {
                let result = '';
                let i = 0;
                while (i < uint8Array.length) {
                    let c = uint8Array[i];

                    if (c < 128) {
                        result += String.fromCharCode(c);
                        i++;
                    } else if (c > 191 && c < 224) {
                        if (i + 1 >= uint8Array.length) {
                            throw new Error('UTF-8 decoding error: incomplete multi-byte sequence');
                        }
                        result += String.fromCharCode(((c & 31) << 6) | (uint8Array[i + 1] & 63));
                        i += 2;
                    } else {
                        if (i + 2 >= uint8Array.length) {
                            throw new Error('UTF-8 decoding error: incomplete multi-byte sequence');
                        }
                        result += String.fromCharCode(((c & 15) << 12) | ((uint8Array[i + 1] & 63) << 6) | (uint8Array[i + 2] & 63));
                        i += 3;
                    }
                }
                return result;
            },
            async onConfirm() {
                if (!this.price || this.price <= 0) {
                    app.globalData.showToast('请输入正确的提现金额');
                    return;
                }
                let obj = {
                    openId: this.openId,
                    appType: 'ALIPAY',
                    price: this.price * 1,
                    oldPrice: this.price * 1,
                    storeId: this.storeId,
                };
                uni.request({
                    url: app.globalData.data.request_url + 'app-api/pay/scanCode/payment',
                    method: 'POST',
                    data: { ...obj },
                    dataType: 'json',
										header:{
											'tenant-id':1
										},
                    success: (res) => {
                        this.pay(res);
                    },
                    fail: (res) => {
                        app.globalData.showToast(res.data.msg);
                    },
                });
            },
            pay(res) {
							let than = this ;
                // 提交请求
                if (res.data.code === 500) {
                    app.globalData.showToast('支付失败');
                    return;
                }
                // 调用微信小程序支付
                const payConfig = JSON.parse(res.data.data);
                // 调用 uni.requestPayment 发起支付
                uni.requestPayment({
                    provider: 'alipay', // 指定支付方式为支付宝
                    orderInfo: payConfig.prepay_id, // 支付宝订单信息字符串
                    // 支付成功回调
                    success: function (res) {
                        console.log('支付成功', res);
												if(res.resultCode==6001){
													app.globalData.showToast('用户取消支付');
													uni.request({
															url: app.globalData.data.request_url + `app-api/system/mqtt/sendMessage?storeId=${than.storeId}&msg="顾客取消支付"`,
															method: 'GET',
															dataType: 'json',
															header:{
																'tenant-id':1
															},
													});
													return;
												}
												if(res.resultCode==9000){
													uni.showToast({
													    title: '支付成功',
													    icon: 'success',
													});
													return;
												}
                        app.globalData.showToast('支付失败');
                    },
                });
            },
            // 搜索失去焦点事件
            search_input_blur_event(e) {
                this.setData({
                    price: e.detail.value * 1 || 0,
                });
            },
        },
    };
</script>
<style scoped>
    .theme_view {
        width: 100%;
        padding-top: 150rpx;
        min-height: 100%;
        background: #f8f8f8 url(https://youxd-image.oss-cn-beijing.aliyuncs.com/app/jianbiantoubu%402x%20%282%29.png) no-repeat top center / 100% auto;
    }
    .top_box {
        margin: 30rpx 40rpx;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 28rpx;
        color: #333333;
        line-height: 40rpx;
        text-align: left;
        font-style: normal;
        text-transform: none;
    }
    .color-666 {
        color: #666;
    }
    .bot_box {
        width: 690rpx;
        background: #ffffff;
        border-radius: 20rpx 20rpx 20rpx 20rpx;
        margin: 0 auto;
        padding: 30rpx;
        box-sizing: border-box;
    }
    .title {
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 28rpx;
        color: #333333;
        line-height: 40rpx;
        text-align: left;
        font-style: normal;
        text-transform: none;
        margin-bottom: 20rpx;
    }
    .input_box {
        /* line-height: 80rpx; */
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .icon {
        width: 32rpx;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 52rpx;
        margin-right: 14rpx;
        color: #333333;
        text-align: left;
        font-style: normal;
        text-transform: none;
    }
    .input {
        width: 560rpx;
        height: 80rpx;
        line-height: 80rpx;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 62rpx;
        line-height: 40rpx;
        text-align: left;
        font-style: normal;
        text-transform: none;
    }
    .but {
        margin-top: 30rpx;
        width: 630rpx;
        height: 88rpx;
        background: #37b19d;
        border-radius: 100rpx 100rpx 100rpx 100rpx;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 32rpx;
        color: #ffffff;
        text-align: center;
        line-height: 88rpx;
        font-style: normal;
        text-transform: none;
    }
</style>
