;my.defineComponent || (my.defineComponent = Component);(my["webpackJsonp"] = my["webpackJsonp"] || []).push([["components/payment/payment"],{

/***/ 1718:
/*!******************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/payment/payment.vue ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./payment.vue?vue&type=template&id=2cdd4fdc&scoped=true& */ 1719);
/* harmony import */ var _payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./payment.vue?vue&type=script&lang=js& */ 1721);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _payment_vue_vue_type_style_index_0_id_2cdd4fdc_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./payment.vue?vue&type=style&index=0&id=2cdd4fdc&scoped=true&lang=css& */ 1723);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 52);

var renderjs





/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "2cdd4fdc",
  null,
  false,
  _payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "components/payment/payment.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 1719:
/*!*************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/payment/payment.vue?vue&type=template&id=2cdd4fdc&scoped=true& ***!
  \*************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./payment.vue?vue&type=template&id=2cdd4fdc&scoped=true& */ 1720);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_template_id_2cdd4fdc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 1720:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/payment/payment.vue?vue&type=template&id=2cdd4fdc&scoped=true& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    iconfont: function () {
      return __webpack_require__.e(/*! import() | components/iconfont/iconfont */ "components/iconfont/iconfont").then(__webpack_require__.bind(null, /*! @/components/iconfont/iconfont.vue */ 1435))
    },
    mpHtml: function () {
      return Promise.all(/*! import() | uni_modules/mp-html/components/mp-html/mp-html */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/mp-html/components/mp-html/mp-html")]).then(__webpack_require__.bind(null, /*! @/uni_modules/mp-html/components/mp-html/mp-html.vue */ 1626))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var m0 =
    (_vm.popup_view_pay_data || null) == null ||
    (_vm.popup_view_pay_data.qrcode_url || null) == null ||
    (_vm.popup_view_pay_data.name || null) == null ||
    (_vm.popup_view_pay_data.order_no || null) == null
      ? _vm.$t("payment.payment.973g2e")
      : null
  var m1 = _vm.$t("payment.payment.iu792d")
  var m2 = _vm.payment_list.length > 0 ? _vm.$t("payment.payment.25r53g") : null
  var m3 = !(_vm.payment_list.length > 0)
    ? _vm.$t("payment.payment.058a46")
    : null
  var m4 =
    (_vm.popup_view_pay_data || null) == null
      ? _vm.$t("payment.payment.973g2e")
      : null
  var m5 = _vm.payment_confirm_modal_status
    ? _vm.$t("common.payment_in_text")
    : null
  var m6 = _vm.payment_confirm_modal_status
    ? _vm.$t("common.not_have_name")
    : null
  var m7 = _vm.payment_confirm_modal_status
    ? _vm.$t("order.order.s8g966")
    : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m0: m0,
        m1: m1,
        m2: m2,
        m3: m3,
        m4: m4,
        m5: m5,
        m6: m6,
        m7: m7,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 1721:
/*!*******************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/payment/payment.vue?vue&type=script&lang=js& ***!
  \*******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./payment.vue?vue&type=script&lang=js& */ 1722);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1722:
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/payment/payment.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 3);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 10));
var _base = _interopRequireDefault(__webpack_require__(/*! @/common/js/lib/base64.js */ 41));
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

var app = getApp();
var componentPopup = function componentPopup() {
  __webpack_require__.e(/*! require.ensure | components/popup/popup */ "components/popup/popup").then((function () {
    return resolve(__webpack_require__(/*! @/components/popup/popup */ 1598));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var _default2 = {
  name: 'pay',
  data: function data() {
    return {
      theme_view: app.globalData.get_theme_value_view(),
      // 支付方式列表
      payment_list: [],
      // 弹窗开关
      is_show_payment_popup: false,
      popup_view_pay_qrcode_is_show: false,
      // 支付弹窗展示数据
      popup_view_pay_data: null,
      // 定时器
      pay_statuc_check_timer: null,
      // 支付id
      payment_id: 0,
      submit_disabled_status: true,
      order_id: 0,
      popup_view_pay_html_is_show: false,
      // 打开url地址定时任务和状态
      open_pay_url_timer: null,
      open_pay_url_status: true,
      // 支付返回数据
      pay_response_data: {},
      // 支付确认弹窗
      payment_confirm_modal_status: false
    };
  },
  props: {
    propCurrencySymbol: {
      type: String,
      default: app.globalData.currency_symbol()
    },
    propPayUrl: {
      type: String,
      default: ''
    },
    propQrcodeUrl: {
      type: String,
      default: ''
    },
    propPaymentList: {
      type: Array,
      default: function _default() {
        return [];
      }
    },
    propIsShowPayment: {
      type: Boolean,
      default: false
    },
    // 订单id
    propTempPayValue: {
      type: [String, Number],
      default: ''
    },
    // 订单id参数名，默认为id
    propPayDataKey: {
      type: String,
      default: 'id'
    },
    // 订单下标  ---- 用于处理支付成功后前端修改成功状态
    propTempPayIndex: {
      type: [Number, String],
      default: 0
    },
    // 支付id 值为0表示没有配置支付方式
    propPaymentId: {
      type: [Number, String],
      default: 0
    },
    // 默认支付id 值为0表示没有默认
    propDefaultPaymentId: {
      type: [Number, String],
      default: 0
    },
    // 付款金额
    propPayPrice: {
      type: [Number, String],
      default: 0
    },
    // 支付跳转页面------跳转成功页面---后返回的页面
    propToPageBack: {
      type: Object,
      default: function _default() {
        return {};
      }
    },
    // 指定所有页面跳转到指定页面------除现金支付外
    propToPage: {
      type: String,
      default: ''
    },
    // 现金支付-指定跳转页面----不进入充值成功页面：不配置则表示不跳转
    propToAppointPage: {
      type: String,
      default: ''
    },
    // 支付失败跳转页面------不传则停留在当前页面
    propToFailPage: {
      type: String,
      default: ''
    },
    //是否需要关闭页面进行跳转
    propIsRedirectTo: {
      type: Boolean,
      default: false
    },
    // 判断错误时是否需要弹窗提示
    propIsFailAlert: {
      type: Boolean,
      default: true
    }
  },
  components: {
    componentPopup: componentPopup
  },
  watch: {
    // 支付方式是否改变
    propPaymentList: function propPaymentList(value, old_value) {
      this.setData({
        payment_list: value
      });
    },
    // 是否显示支付方式
    propIsShowPayment: function propIsShowPayment(new_val, old_val) {
      if (new_val !== old_val) {
        var bool = true;
        if (this.payment_list.length == 1) {
          bool = false;
          this.setData({
            payment_id: this.payment_list[0].id
          });
        } else {
          var self = this;
          self.payment_list.forEach(function (item) {
            var new_payment_id = Number(self.propPaymentId) == 0 ? self.propDefaultPaymentId : Number(self.propPaymentId);
            if (item.id == new_payment_id) {
              bool = false;
            }
          });
          this.setData({
            payment_id: Number(this.propPaymentId) == 0 ? this.propDefaultPaymentId : Number(this.propPaymentId)
          });
        }
        this.setData({
          is_show_payment_popup: new_val,
          submit_disabled_status: bool
        });
      }
    }
  },
  // 页面被展示
  created: function created() {
    this.setData({
      payment_list: this.propPaymentList,
      payment_id: Number(this.propPaymentId) == 0 ? this.propDefaultPaymentId : Number(this.propPaymentId)
    });
  },
  methods: {
    // 支付弹窗关闭
    payment_popup_event_close: function payment_popup_event_close(e) {
      this.setData({
        is_show_payment_popup: false
      });
      this.$emit('close-payment-popup', false);
    },
    // 支付二维码展示窗口事件
    popup_view_pay_qrcode_event_close: function popup_view_pay_qrcode_event_close(e) {
      // 关闭弹窗
      this.setData({
        popup_view_pay_qrcode_is_show: false
      });
      // 清除定时和支付数据
      clearInterval(this.pay_statuc_check_timer);
    },
    // 选择支付方式
    checked_payment: function checked_payment(e) {
      this.setData({
        payment_id: e.currentTarget.dataset.value,
        submit_disabled_status: false
      });
    },
    // 支付弹窗发起支付
    popup_payment_event: function popup_payment_event() {
      if (this.submit_disabled_status) {
        app.globalData.showToast(this.$t('payment.payment.x6d585'));
        return false;
      }
      this.setData({
        is_show_payment_popup: false
      });
      this.pay_handle(this.propTempPayValue, this.payment_id);
      this.$emit('close-payment-popup', false);
    },
    // 支付方法
    pay_handle: function pay_handle(order_id) {
      var _this = this;
      var payment_id = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var payment_list = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
      // 没有指定支付方式则使用属性传过来的值
      if ((payment_list || null) != null && payment_list.length > 0) {
        this.setData({
          payment_list: payment_list
        });
      }
      // 没有支付方式
      if ((payment_id || 0) == 0) {
        this.pay_handle_event(order_id, payment_id);
      } else {
        // 循环匹配支付方式
        this.payment_list.forEach(function (item) {
          if (item.id == payment_id) {
            if (item.payment == 'WalletPay') {
              var self = _this;
              uni.showModal({
                title: self.$t('common.warm_tips'),
                content: self.$t('payment.payment.011cj4'),
                confirmText: self.$t('common.confirm'),
                cancelText: self.$t('common.not_yet'),
                success: function success(res) {
                  if (res.confirm) {
                    self.pay_handle_event(order_id, payment_id);
                  } else {
                    self.order_item_pay_fail_handle(null, order_id, self.$t('paytips.paytips.6mpsl7'));
                  }
                }
              });
            } else {
              _this.pay_handle_event(order_id, payment_id);
            }
          }
        });
      }
    },
    // 支付处理
    pay_handle_event: function pay_handle_event(order_id) {
      var _post_data,
        _this2 = this;
      var payment_id = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      // 没有指定支付方式则不匹配支付标识
      var payment = null;
      if ((payment_id || 0) != 0) {
        // 支付方式
        for (var i in this.payment_list) {
          if (this.payment_list[i]['id'] == (payment_id || this.payment_id)) {
            payment = this.payment_list[i];
          }
        }
        if (payment == null) {
          app.globalData.showToast(this.$t('payment.payment.7ihx9u'));
          return false;
        }
      }

      // 请求数据
      var post_data = (_post_data = {}, (0, _defineProperty2.default)(_post_data, this.propPayDataKey, order_id), (0, _defineProperty2.default)(_post_data, "payment_id", payment_id || this.payment_id), _post_data);
      // h5自定义重定向地址

      // 请求支付接口
      uni.showLoading({
        title: this.$t('payment.payment.e1f54e'),
        mask: true
      });
      if (this.propPayUrl) {
        uni.request({
          url: this.propPayUrl,
          method: 'POST',
          data: post_data,
          dataType: 'json',
          success: function success(res) {
            uni.hideLoading();
            var data = res.data.data;
            _this2.setData({
              pay_response_data: data || {}
            });
            if (res.data.code == 0) {
              // 是否直接支付成功
              if ((data.is_success || 0) == 1) {
                // 数据设置
                _this2.order_item_pay_success_handle(data, order_id, false);
                app.globalData.showToast(_this2.$t('paytips.paytips.679rxu'), 'success');
                setTimeout(function () {
                  _this2.to_success_page_event();
                }, 2000);
              } else {
                // 支付方式类型
                var payment_type = Number(data.is_payment_type || 0);
                switch (payment_type) {
                  // 正常线上支付
                  case 0:
                    _this2.mp_pay_handle(_this2, data, order_id);
                    break;
                  // 线下支付
                  case 1:
                    // 现金支付
                    var self = _this2;
                    uni.showModal({
                      content: res.data.msg,
                      showCancel: false,
                      confirmText: self.$t('common.confirm'),
                      success: function success(res) {
                        if (res.confirm) {
                          self.to_other(order_id);
                        } else {
                          self.order_item_pay_fail_handle(data, order_id, self.$t('paytips.paytips.6mpsl7'));
                        }
                      }
                    });
                    break;
                  // 钱包支付
                  case 2:
                    _this2.order_item_pay_success_handle(data, order_id);
                    break;
                  // 默认
                  default:
                    app.globalData.showToast(_this2.$t('payment.payment.vhx5dv'));
                }
              }
            } else {
              // 是否返回html代码展示、则提示错误
              if (res.data.code == -6666 && (data || null) != null) {
                _this2.setData({
                  popup_view_pay_data: data,
                  popup_view_pay_html_is_show: true
                });
              } else {
                _this2.order_item_pay_fail_handle(data, order_id, res.data.msg);
              }
            }
          },
          fail: function fail(res) {
            uni.hideLoading();
            app.globalData.showToast(_this2.$t('common.internet_error_tips'));
          }
        });
      } else {
        app.globalData.showToast(this.$t('payment.payment.597s8b'));
      }
    },
    // APP支付
    app_pay_handle: function app_pay_handle(self, data, order_id) {
      var arr = {
        Alipay: 'alipay',
        Weixin: 'wxpay',
        PayPal: 'paypal'
      };
      var pay_value = arr[data.payment.payment] || null;
      if (pay_value != null) {
        uni.getProvider({
          service: 'payment',
          success: function success(res) {
            if (~res.provider.indexOf(pay_value)) {
              var pay_data = (data.data.pay_data || null) == null ? data.data : data.data.pay_data;
              uni.requestPayment({
                provider: pay_value,
                orderInfo: pay_data,
                success: function success(res) {
                  // 是否需要回调捕获
                  var call_back_url = data.data.call_back_url || null;
                  if (call_back_url != null) {
                    uni.request({
                      url: call_back_url,
                      method: 'GET'
                    });
                  }

                  // 成功处理数据
                  self.order_item_pay_success_handle(data, order_id);
                },
                fail: function fail(err) {
                  self.order_item_pay_fail_handle(data, order_id, self.$t('paytips.paytips.6y488i'));
                }
              });
            } else {
              app.globalData.showToast(data.payment.payment + self.$t('payment.payment.bv637f'));
            }
          }
        });
      } else {
        // 先清除定时任务
        if (self.open_pay_url_timer != null) {
          clearTimeout(self.open_pay_url_timer);
        }
        // 显示加载层
        uni.showLoading({
          title: self.$t('common.loading_in_text'),
          mask: true
        });
        // 设置打开url状态
        self.setData({
          open_pay_url_status: true
        });
        // 打开url
        plus.runtime.openURL(data.data, function (error) {
          uni.hideLoading();
          // 打开url失败、并进入提示失败环节
          self.setData({
            open_pay_url_status: false
          });
          self.order_item_pay_fail_handle(data, order_id, error.message + '(' + error.code + ')');
        });
        // 定时3秒后提示用户确认支付状态
        self.open_pay_url_timer = setTimeout(function () {
          if (self.open_pay_url_status) {
            uni.hideLoading();
            uni.showModal({
              content: self.$t('payment.payment.sdfs31'),
              showCancel: true,
              cancelText: self.$t('common.not_have_name'),
              confirmText: self.$t('order.order.s8g966'),
              success: function success(res) {
                if (res.confirm) {
                  self.order_item_pay_success_handle(data, order_id);
                } else {
                  self.order_item_pay_fail_handle(data, order_id, self.$t('paytips.paytips.6y488i'));
                }
              }
            });
          }
        }, 3000);
      }
    },
    // 快手小程序
    kuaishou_pay_handle: function kuaishou_pay_handle(self, data, order_id) {
      uni.pay({
        orderInfo: data.data,
        serviceId: '1',
        success: function success(res) {
          // 数据设置
          self.order_item_pay_success_handle(data, order_id);
        },
        fail: function fail(res) {
          self.order_item_pay_fail_handle(data, order_id, self.$t('paytips.paytips.6y488i'));
        }
      });
    },
    // 头条小程序非普通交易支付处理
    toutiao_transaction_pay_handle: function toutiao_transaction_pay_handle(self, data, order_id) {
      if (!uni.canIUse('requestOrder') || !uni.canIUse('getOrderPayment')) {
        app.globalData.showToast(self.$t('payment.payment.4dszme'));
        return false;
      }
      uni.requestOrder({
        data: data.data.data,
        byteAuthorization: data.data.auth,
        success: function success(res) {
          uni.getOrderPayment({
            orderId: res.orderId,
            success: function success(res) {
              // 数据设置
              self.order_item_pay_success_handle(data, order_id);
            },
            fail: function fail(res) {
              self.order_item_pay_fail_handle(data, order_id, self.$t('paytips.paytips.6y488i'));
            }
          });
        },
        fail: function fail(res) {
          app.globalData.showToast(res.errMsg + '(' + res.errNo + ')');
        }
      });
    },
    // 小程序: 微信、支付宝、百度、头条、QQ
    mp_pay_handle: function mp_pay_handle(self, data, order_id) {
      // 是否打开另一个小程序
      if (typeof data.data != 'string' && (data.data.appid || null) != null && (data.data.path || null) != null && (data.data.order_no || null) != null) {
        uni.navigateToMiniProgram({
          appId: data.data.appid,
          path: data.data.path,
          extraData: data.data.extra_data || {},
          success: function success(res) {
            // 支付状态验证
            self.pay_status_check_handle(self, data, order_id);

            // 提示弹窗
            self.setData({
              payment_confirm_modal_status: true
            });
          },
          fail: function fail(res) {
            app.globalData.showToast(self.$t('paytips.paytips.6y488i'));
          }
        });
      } else {
        uni.requestPayment({
          orderInfo: data.data,
          success: function success(res) {
            if (res.resultCode != 9000) {
              self.order_item_pay_fail_handle(data, order_id, res.memo || self.$t('paytips.paytips.6y488i'));
              return false;
            }

            // 数据设置
            self.order_item_pay_success_handle(data, order_id);
          },
          fail: function fail(res) {
            var msg = res.memo || res.errMsg || self.$t('paytips.paytips.6y488i');
            var code = res.resultCode || res.errCode || res.errNo || null;
            self.order_item_pay_fail_handle(data, order_id, msg + (code == null ? '' : '(' + code + ')'));
          }
        });
      }
    },
    // QQ支付处理
    qq_pay_handle: function qq_pay_handle(self, data, order_id) {
      // 是否微信支付
      if (data.payment.payment == 'Weixin') {
        uni.requestWxPayment({
          url: data.data,
          referer: app.globalData.data.request_url,
          success: function success(res) {
            app.globalData.alert({
              msg: self.$t('payment.payment.k2i010'),
              is_show_cancel: 0
            });
            // 支付接口调用成功，但是不知道是否支付成功，所以需要重新获取列表数据
            self.$emit('reset-event');
          },
          fail: function fail(res) {
            self.order_item_pay_fail_handle(data, order_id, self.$t('paytips.paytips.6y488i'));
          }
        });
      } else {
        self.mp_pay_handle(self, data, order_id);
      }
    },
    // h5支付处理
    h5_pay_handle: function h5_pay_handle(self, data, order_id) {
      // 字符串则为跳转地址直接进入
      if (typeof data.data == 'string') {
        window.location.href = data.data;
      } else {
        var status = false;
        // 微信jsapi
        if (data.payment.payment == 'Weixin' && (data.data.appId || null) != null && (data.data.timeStamp || null) != null && (data.data.nonceStr || null) != null && (data.data.package || null) != null && (data.data.signType || null) != null && (data.data.paySign || null) != null) {
          var onBridgeReady = function onBridgeReady() {
            WeixinJSBridge.invoke('getBrandWCPayRequest', {
              appId: data.data.appId,
              timeStamp: data.data.timeStamp,
              nonceStr: data.data.nonceStr,
              package: data.data.package,
              signType: data.data.signType,
              paySign: data.data.paySign
            }, function (res) {
              if (res.err_msg == 'get_brand_wcpay_request:ok') {
                // 数据设置
                self.order_item_pay_success_handle(data, order_id);
              } else {
                self.order_item_pay_fail_handle(data, order_id, res.err_msg);
              }
            });
          };
          status = true;
          if (typeof WeixinJSBridge == 'undefined') {
            if (document.addEventListener) {
              document.addEventListener('WeixinJSBridgeReady', onBridgeReady, false);
            } else if (document.attachEvent) {
              document.attachEvent('WeixinJSBridgeReady', onBridgeReady);
              document.attachEvent('onWeixinJSBridgeReady', onBridgeReady);
            }
          } else {
            onBridgeReady();
          }
        }
        // 二维码展示
        if ((data.data.qrcode_url || null) != null && (data.data.name || null) != null && (data.data.order_no || null) != null) {
          status = true;
          // 显示支付窗口
          self.setData({
            popup_view_pay_data: data.data,
            popup_view_pay_qrcode_is_show: true
          });
          // 状态验证
          self.pay_status_check_handle(self, data, order_id);
        }
        // 返回html表单
        if ((data.data.html || null) != null) {
          status = true;
          var div = document.createElement('paydivform');
          div.innerHTML = data.data.html;
          document.body.appendChild(div);
          var fm = document.forms;
          var fm_len = fm.length;
          if (fm_len > 0) {
            fm[fm_len - 1].submit();
          }
        }
        // 未匹配到的支付处理方式
        if (!status) {
          app.globalData.showToast(data.payment.name + self.$t('payment.payment.2rw3qh'));
        }
      }
    },
    // 支付状态验证处理
    pay_status_check_handle: function pay_status_check_handle(self, data, order_id) {
      // 先清除已存在的定时
      clearInterval(self.pay_statuc_check_timer);
      // 定时校验支付状态
      var timer = setInterval(function () {
        uni.request({
          url: self.propQrcodeUrl,
          method: 'POST',
          data: {
            order_no: data.data.order_no
          },
          dataType: 'json',
          success: function success(res) {
            if (res.data.code == 0) {
              // 清除定时、支付数据、弹窗
              clearInterval(self.pay_statuc_check_timer);
              self.setData({
                popup_view_pay_data: null,
                popup_view_pay_qrcode_is_show: false,
                payment_confirm_modal_status: false
              });
              // 数据设置
              self.order_item_pay_success_handle(data, order_id);
            } else {
              // -333支付中、其它状态则提示错误
              if (res.data.code != -333) {
                clearInterval(self.pay_statuc_check_timer);
                app.globalData.showToast(res.data.msg);
              }
            }
          },
          fail: function fail() {
            clearInterval(self.pay_statuc_check_timer);
            self.order_item_pay_fail_handle(data, order_id, self.$t('common.internet_error_tips'));
          }
        });
      }, 3000);
      self.setData({
        pay_statuc_check_timer: timer
      });
    },
    // 支付确认弹窗事件
    payment_confirm_event: function payment_confirm_event(e) {
      // 关闭弹窗清除定时任务
      this.setData({
        payment_confirm_modal_status: false
      });
      clearInterval(this.pay_statuc_check_timer);
      // 回调处理
      if (parseInt(e.currentTarget.dataset.type || 0) == 1) {
        this.order_item_pay_success_handle(this.pay_response_data, this.order_id);
      } else {
        this.order_item_pay_fail_handle(this.pay_response_data, this.order_id, this.$t('paytips.paytips.6y488i'));
      }
    },
    // 支付成功数据设置 data:后台返回的参数， order_id: 订单id，is_to_page，是否需要跳转页面的参数控制
    order_item_pay_success_handle: function order_item_pay_success_handle(data, order_id) {
      var is_to_page = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
      var back_data = {
        data: data,
        order_id: order_id,
        temp_pay_index: this.propTempPayIndex,
        payment_id: this.payment_id,
        is_to_page: is_to_page
      };
      this.$emit('pay-success', back_data);
      if (is_to_page) {
        this.to_success_page_event();
      }
    },
    // 支付失败数据设置 data:后台返回的参数， order_id: 订单id, msg: 错误提示信息
    order_item_pay_fail_handle: function order_item_pay_fail_handle(data, order_id, msg) {
      var back_data = {
        data: data,
        order_id: order_id,
        temp_pay_index: this.propTempPayIndex,
        payment_id: this.payment_id
      };
      this.$emit('pay-fail', back_data);
      this.to_fail_page_event(msg);
    },
    // 成功跳转
    to_success_page_event: function to_success_page_event() {
      if (this.propToPage) {
        // 跳转支付页面
        app.globalData.url_open(this.propToPage, true);
      } else {
        var url_data = {
          code: '9000'
        };
        url_data = Object.assign({}, url_data, this.propToPageBack);
        // 跳转支付页面
        app.globalData.url_open('/pages/paytips/paytips?params=' + encodeURIComponent(_base.default.encode(JSON.stringify(url_data))), this.propIsRedirectTo);
      }
    },
    // 失败跳转
    to_fail_page_event: function to_fail_page_event(msg) {
      var to_fail_page = this.propToFailPage || null;
      if (to_fail_page != null) {
        var join = to_fail_page.indexOf('?') == -1 ? '?' : '&';
        to_fail_page += join + 'msg=' + msg;
        if (this.propIsFailAlert) {
          // 现金支付
          uni.showModal({
            content: msg,
            showCancel: false,
            confirmText: this.$t('common.confirm'),
            success: function success(res) {
              if (res.confirm) {
                // 跳转支付页面
                app.globalData.url_open(to_fail_page, true);
              }
            }
          });
        } else {
          // 跳转支付页面
          app.globalData.url_open(to_fail_page, true);
        }
      } else {
        if (msg) {
          app.globalData.showToast(msg);
        }
      }
    },
    to_other: function to_other(order_id) {
      if (this.propToAppointPage) {
        // 跳转订单列表页
        app.globalData.url_open(this.propToAppointPage, true);
      }
    },
    // 页面卸载
    onUnload: function onUnload(e) {
      clearInterval(this.pay_statuc_check_timer);
    },
    // 支付html展示窗口事件
    popup_view_pay_html_event_close: function popup_view_pay_html_event_close(e) {
      this.setData({
        popup_view_pay_html_is_show: false
      });
      this.to_other();
    }
  }
};
exports.default = _default2;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-alipay/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 1723:
/*!***************************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/payment/payment.vue?vue&type=style&index=0&id=2cdd4fdc&scoped=true&lang=css& ***!
  \***************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_style_index_0_id_2cdd4fdc_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./payment.vue?vue&type=style&index=0&id=2cdd4fdc&scoped=true&lang=css& */ 1724);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_style_index_0_id_2cdd4fdc_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_style_index_0_id_2cdd4fdc_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_style_index_0_id_2cdd4fdc_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_style_index_0_id_2cdd4fdc_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_payment_vue_vue_type_style_index_0_id_2cdd4fdc_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1724:
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/payment/payment.vue?vue&type=style&index=0&id=2cdd4fdc&scoped=true&lang=css& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

}]);
;(my["webpackJsonp"] = my["webpackJsonp"] || []).push([
    'components/payment/payment-create-component',
    {
        'components/payment/payment-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('1')['createComponent'](__webpack_require__(1718))
        })
    },
    [['components/payment/payment-create-component']]
]);
