<template>
    <view class="theme_view">
        <view class="top_box">
            <view class=""> m_id:{{ m_id }} </view>
            <view class="color-666"> userId：{{ userId }} </view>
            <view class=""> 付款给:{{ Merchanttxt }} </view>
            <view class="color-666"> 地址：{{ addresstxt }} </view>
        </view>
        <view class="bot_box">
            <view class="title"> 支付金额</view>
            <view class="input_box">
                <text class="icon">¥</text>
                <input type="number" class="input" autocomplete="off" focus  placeholder="请输入金额" name="verify" />
            </view>
            <view class="but" type="default">付款</view>
        </view>
    </view>
</template>
<script>
    const app = getApp();
    export default {
        data() {
            return {
                theme_view: '商家付款',
                m_id: '',
                userId: '',
                Merchanttxt: '',
                addresstxt: '',
                openId:""
            };
        },

        async onLoad(params) {
            // 调用公共事件方法
            // app.globalData.page_event_onload_handle(params);
            const codeResult = await uni.login();
            console.log(codeResult,"codeResult")
            if(codeResult[0]){
                console.log("获取登录失败")
                return;
            }
            let than=this
            uni.request({
                url: "http://192.168.1.20:48080/app-api/member/auth/ali-mini-app-login",
                method: "POST",
                data: { code: codeResult[1].authCode },
                dataType: "json",
                success: (res) => {
                    than.setData({
                        openId:res.data
                    })
                },
                fail: () => {
                  
                },
            });
        },
        onShow() {
          this.init();
        },

        methods: {
            // 获取数据
            init() {
                const q = decodeURIComponent(app.globalData.data.qrCode);
                console.log(q);
                if (q) {
                    let data = q.split('?')[1]; // 参数
                    let data2 = data.split('-'); //
                    let MerchantStrs = data2[2].split('+');
                    let addressStrs = data2[3].split('+');
                    let Merchanttxt = this.utf8ArrayToString(new Uint8Array(MerchantStrs));
                    let addresstxt = this.utf8ArrayToString(new Uint8Array(addressStrs));
                    this.m_id = data2[0];
                    this.userId = data2[1];
                    this.Merchanttxt = Merchanttxt;
                    this.addresstxt = addresstxt;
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
        },
    };
</script>
<style scoped>
	.theme_view{
		width: 100%;
		padding-top: 150rpx ;
		min-height: 100%;
		background: #F8F8F8 url(https://youxd-image.oss-cn-beijing.aliyuncs.com/app/jianbiantoubu%402x%20%282%29.png) no-repeat top center / 100% auto;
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
        font-weight: 400;
        font-size: 28rpx;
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
