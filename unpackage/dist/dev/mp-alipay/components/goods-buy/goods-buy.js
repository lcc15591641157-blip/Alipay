;my.defineComponent || (my.defineComponent = Component);(my["webpackJsonp"] = my["webpackJsonp"] || []).push([["components/goods-buy/goods-buy"],{

/***/ 1591:
/*!**********************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-buy/goods-buy.vue ***!
  \**********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./goods-buy.vue?vue&type=template&id=f4188ab8& */ 1592);
/* harmony import */ var _goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./goods-buy.vue?vue&type=script&lang=js& */ 1594);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _goods_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./goods-buy.vue?vue&type=style&index=0&lang=css& */ 1596);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 52);

var renderjs





/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__["render"],
  _goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "components/goods-buy/goods-buy.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 1592:
/*!*****************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-buy/goods-buy.vue?vue&type=template&id=f4188ab8& ***!
  \*****************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./goods-buy.vue?vue&type=template&id=f4188ab8& */ 1593);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_template_id_f4188ab8___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 1593:
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-buy/goods-buy.vue?vue&type=template&id=f4188ab8& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    (_vm.goods.show_inventory_status || 0) == 1
      ? _vm.$t("goods-detail.goods-detail.1s79t4")
      : null
  var m1 =
    (_vm.goods.is_exist_many_spec || 0) == 1 &&
    _vm.goods_spec_choose.length == 0
      ? _vm.$t("goods-buy.goods-buy.ufdm25")
      : null
  var m2 = !(
    (_vm.goods.is_exist_many_spec || 0) == 1 &&
    _vm.goods_spec_choose.length == 0
  )
    ? _vm.$t("goods-buy.goods-buy.737wzz")
    : null
  var m3 =
    !(
      (_vm.goods.is_exist_many_spec || 0) == 1 &&
      _vm.goods_spec_choose.length == 0
    ) && !((_vm.opt_button || null) != null && _vm.opt_button.length > 0)
      ? _vm.$t("index.index.7w75zb")
      : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m0: m0,
        m1: m1,
        m2: m2,
        m3: m3,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 1594:
/*!***********************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-buy/goods-buy.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./goods-buy.vue?vue&type=script&lang=js& */ 1595);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1595:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-buy/goods-buy.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 3);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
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

var app = getApp();
var componentPopup = function componentPopup() {
  __webpack_require__.e(/*! require.ensure | components/popup/popup */ "components/popup/popup").then((function () {
    return resolve(__webpack_require__(/*! @/components/popup/popup */ 1598));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var _default2 = {
  data: function data() {
    return {
      theme_view: app.globalData.get_theme_value_view(),
      params: {},
      back_data: {},
      popup_status: false,
      goods_spec_base_price: 0,
      goods_spec_base_original_price: 0,
      goods_spec_base_inventory: 0,
      goods_spec_base_buy_min_number: 0,
      goods_spec_base_buy_max_number: 0,
      goods_spec_base_images: '',
      goods: {},
      goods_spec_choose: [],
      buy_number: 1,
      buy_event_type: 'cart',
      opt_button: [],
      is_direct_cart: 0,
      is_success_tips: 1,
      // 选中规格临时定时变量
      spec_selected_timer: null,
      spec_selected_timerout: null,
      // 智能工具插件
      plugins_intellectstools_config: app.globalData.get_config('plugins_base.intellectstools.data')
    };
  },
  components: {
    componentPopup: componentPopup
  },
  props: {
    propParams: {
      type: [String, Object],
      default: function _default() {
        return {};
      }
    },
    propCurrencySymbol: {
      type: String,
      default: app.globalData.currency_symbol()
    },
    // 弹窗层级
    propIndex: {
      type: Number,
      default: 100
    }
  },
  created: function created() {},
  methods: {
    // 初始化
    init: function init() {
      var goods = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var back_data = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      if (!app.globalData.is_single_page_check()) {
        return false;
      }
      params = params || {};

      // 状态默认开启弹窗
      var status = true;
      // 商品可选规格
      var goods_spec_choose = (goods.specifications || null) != null ? goods.specifications.choose || [] : [];
      // 无规格是否直接操作
      var is_direct_cart = 0;
      if ((params.is_direct_cart || 0) == 1 && parseInt(goods.is_exist_many_spec || 0) == 0 && goods_spec_choose.length == 0) {
        status = false;
        is_direct_cart = 1;
      }
      // 是否成功提示、默认提示
      var is_success_tips = params.is_success_tips == undefined ? 1 : params.is_success_tips || 0;
      // 直接加购、并且用户已经存在购物车则依次+1
      if (is_direct_cart == 1 && parseInt(goods.user_cart_count || 0) > 0) {
        var buy_number = 1;
      } else {
        var buy_number = goods.buy_min_number || 1;
      }

      // 购买按钮处理，仅展示购买和购物车
      var opt_button = [];
      var buy_button = params.buy_button || null;
      if (buy_button != null && (buy_button.data || null) != null && buy_button.data.length > 0) {
        var arr = ['buy', 'cart', 'show'];
        for (var i in buy_button.data) {
          if (arr.indexOf(buy_button.data[i]['type']) != -1) {
            opt_button.push(buy_button.data[i]);
          }
        }
      }

      // 设置数据
      this.setData({
        popup_status: status,
        params: params || {},
        back_data: back_data,
        goods: goods || {},
        goods_spec_choose: goods_spec_choose,
        goods_spec_base_price: goods.price,
        goods_spec_base_original_price: goods.original_price || 0,
        goods_spec_base_inventory: goods.inventory,
        goods_spec_base_images: goods.images,
        buy_number: buy_number,
        buy_event_type: params.buy_event_type || 'cart',
        opt_button: opt_button,
        is_direct_cart: is_direct_cart,
        is_success_tips: is_success_tips
      });

      // 初始化不能选择规格处理
      this.spec_handle_dont(0, 1);

      // 获取规格详情
      this.get_spec_detail();

      // 规格选中处理
      this.selected_spec_handle();

      // 是否直接操作加入购物车
      if (is_direct_cart) {
        this.spec_confirm_event();
      }
    },
    // 规格选中处理
    selected_spec_handle: function selected_spec_handle() {
      var temp_spec_choose = this.goods_spec_choose;
      if (temp_spec_choose.length > 0) {
        // 是否已选择
        var active_count = 0;
        for (var i in temp_spec_choose) {
          for (var k in temp_spec_choose[i]['value']) {
            if ((temp_spec_choose[i]['value'][k]['is_active'] || null) != null) {
              active_count++;
            }
          }
        }
        if (active_count > 0) {
          return false;
        }

        // 是否指定规格初始化
        var spec = (this.propParams || null) != null && (this.propParams.spec || null) != null ? this.propParams.spec : null;
        if (spec != null) {
          this.appoint_selected_spec_handle(temp_spec_choose, spec);
        } else {
          // 是否默认选中第一个规格、、已存在指定规格初始化则不走默认选择第一个规格
          this.plugins_intellectstools_selected_spec_handle(temp_spec_choose);
        }
      }
    },
    // 指定规格初始化
    appoint_selected_spec_handle: function appoint_selected_spec_handle(spec_choose, spec) {
      spec = decodeURIComponent(spec).split('|');
      if (spec.length == spec_choose.length) {
        // 选择处理
        var self = this;
        // 销毁之前的任务
        clearInterval(self.spec_selected_timer);
        clearInterval(self.spec_selected_timerout);
        // 必须存在购买和加入购物车任意一个、规格必须多个
        var sku_count = app.globalData.get_length(spec_choose);
        // 先清除价格展示信息
        self.setData({
          goods_spec_base_price: '...',
          goods_spec_base_original_price: '...'
        });
        var num = 0;
        var timer = setInterval(function () {
          for (var i in spec_choose) {
            // 清除价格展示信息、避免获取价格类型赋值
            self.setData({
              goods_spec_base_price: '...',
              goods_spec_base_original_price: '...'
            });
            // 必须不存在已选择项
            var active = spec_choose[i]['value'].map(function (v) {
              return v.is_active;
            }).join('') || null;
            if (active == null) {
              // 不能选择规格处理
              self.spec_handle_dont(i);

              // 规格选择处理
              var temp_spec = spec[i];
              var status = false;
              for (var k in spec_choose[i]['value']) {
                // 必须是可选和未选
                if (!status && (spec_choose[i]['value'][k]['is_disabled'] || null) == null && (spec_choose[i]['value'][k]['is_dont'] || null) == null && temp_spec == spec_choose[i]['value'][k]['name']) {
                  self.goods_spec_choice_handle(i, k);
                  status = true;
                  num++;
                }
              }
            }
          }
          if (num >= sku_count) {
            clearInterval(self.spec_selected_timer);
          }
        }, 100);
        var timerout = setTimeout(function () {
          clearInterval(self.spec_selected_timerout);
        }, 20000);
        self.setData({
          spec_selected_timer: timer,
          spec_selected_timerout: timerout
        });
      }
    },
    // 默认选中第一个规格 - 智能工具箱插件
    plugins_intellectstools_selected_spec_handle: function plugins_intellectstools_selected_spec_handle(spec_choose) {
      // 选择处理
      var self = this;
      // 销毁之前的任务
      clearInterval(self.spec_selected_timer);
      clearInterval(self.spec_selected_timerout);
      // 读取智能工具插件配置、是否开启
      var config = self.plugins_intellectstools_config || null;
      if (config != null && (config.is_goods_detail_selected_first_spec || 0) == 1) {
        // 必须存在购买和加入购物车任意一个、规格必须多个
        var sku_count = app.globalData.get_length(spec_choose);
        // 先清除价格展示信息
        self.setData({
          goods_spec_base_price: '...',
          goods_spec_base_original_price: '...'
        });
        var num = 0;
        var timer = setInterval(function () {
          for (var i in spec_choose) {
            // 清除价格展示信息、避免获取价格类型赋值
            self.setData({
              goods_spec_base_price: '...',
              goods_spec_base_original_price: '...'
            });
            // 必须不存在已选择项
            var active = spec_choose[i]['value'].map(function (v) {
              return v.is_active;
            }).join('') || null;
            if (active == null) {
              // 不能选择规格处理
              self.spec_handle_dont(i);

              // 规格选择处理
              var status = false;
              for (var k in spec_choose[i]['value']) {
                // 必须是可选和未选
                if (!status && (spec_choose[i]['value'][k]['is_disabled'] || null) == null && (spec_choose[i]['value'][k]['is_dont'] || null) == null) {
                  self.goods_spec_choice_handle(i, k);
                  status = true;
                  num++;
                }
              }
            }
          }
          if (num >= sku_count) {
            clearInterval(self.spec_selected_timer);
          }
        }, 100);
        var timerout = setTimeout(function () {
          clearInterval(self.spec_selected_timerout);
        }, 20000);
        self.setData({
          spec_selected_timer: timer,
          spec_selected_timerout: timerout
        });
      }
    },
    // 弹层关闭
    popup_close_event: function popup_close_event(e) {
      this.setData({
        popup_status: false
      });
    },
    // 规格事件
    goods_spec_choice_event: function goods_spec_choice_event(e) {
      var key = e.currentTarget.dataset.key || 0;
      var keys = e.currentTarget.dataset.keys || 0;
      this.goods_spec_choice_handle(key, keys);
    },
    // 规格选择处理
    goods_spec_choice_handle: function goods_spec_choice_handle(key, keys) {
      var temp_spec = this.goods_spec_choose;
      var temp_images = this.goods_spec_base_images;
      // 不能选择和禁止选择跳过
      if ((temp_spec[key]['value'][keys]['is_dont'] || null) == null && (temp_spec[key]['value'][keys]['is_disabled'] || null) == null) {
        // 规格选择
        for (var i in temp_spec) {
          for (var k in temp_spec[i]['value']) {
            if ((temp_spec[i]['value'][k]['is_dont'] || null) == null && (temp_spec[i]['value'][k]['is_disabled'] || null) == null) {
              if (key == i) {
                if (keys == k && (temp_spec[i]['value'][k]['is_active'] || null) == null) {
                  temp_spec[i]['value'][k]['is_active'] = 'cr-white bg-main br-main';
                  if ((temp_spec[i]['value'][k]['images'] || null) != null) {
                    temp_images = temp_spec[i]['value'][k]['images'];
                  }
                } else {
                  temp_spec[i]['value'][k]['is_active'] = '';
                }
              }
            }
          }
        }
        this.setData({
          goods_spec_choose: temp_spec,
          goods_spec_base_images: temp_images
        });

        // 不能选择规格处理
        this.spec_handle_dont(key);

        // 获取下一个规格类型
        this.get_spec_type(key);

        // 获取规格详情
        this.get_spec_detail();

        // 规格选择回调
        this.$emit('SpecChoiceEvent', {
          goods_id: this.goods.id,
          spec: this.choice_spec_data(),
          goods_spec_choose: this.goods_spec_choose
        });
      }
    },
    // 获取下一个规格类型
    get_spec_type: function get_spec_type(key) {
      var _this = this;
      var temp_spec = this.goods_spec_choose;
      var active_index = parseInt(key) + 1;
      var sku_count = app.globalData.get_length(temp_spec);
      if (active_index <= 0 || active_index >= sku_count) {
        return false;
      }

      // 获取规格值
      var spec = this.choice_spec_data();
      if (spec.length <= 0) {
        return false;
      }

      // 获取数据
      var data = this.params;
      data['id'] = this.goods.id;
      data['spec'] = JSON.stringify(spec);
      uni.request({
        url: app.globalData.get_request_url('spectype', 'goods'),
        method: 'POST',
        data: data,
        dataType: 'json',
        success: function success(res) {
          if (res.data.code == 0) {
            var spec_type = res.data.data.spec_type;
            var spec_count = spec.length;
            var index = spec_count > 0 ? spec_count : 0;
            if (index < sku_count) {
              for (var i in temp_spec) {
                for (var k in temp_spec[i]['value']) {
                  if (index == i) {
                    temp_spec[i]['value'][k]['is_dont'] = '';
                    var temp_value = temp_spec[i]['value'][k]['name'];
                    var temp_status = false;
                    for (var t in spec_type) {
                      if (spec_type[t] == temp_value) {
                        temp_status = true;
                        break;
                      }
                    }
                    if (temp_status == true) {
                      temp_spec[i]['value'][k]['is_disabled'] = '';
                    } else {
                      temp_spec[i]['value'][k]['is_disabled'] = 'spec-items-disabled';
                    }
                  }
                }
              }
              _this.setData({
                goods_spec_choose: temp_spec
              });
            }
          } else {
            app.globalData.showToast(res.data.msg);
          }
        },
        fail: function fail() {
          app.globalData.showToast(_this.$t('common.internet_error_tips'));
        }
      });
    },
    // 选择规格数据
    choice_spec_data: function choice_spec_data() {
      var spec = [];
      var temp_spec = this.goods_spec_choose;
      for (var i in temp_spec) {
        for (var k in temp_spec[i]['value']) {
          if ((temp_spec[i]['value'][k]['is_active'] || null) != null) {
            spec.push({
              type: temp_spec[i]['name'],
              value: temp_spec[i]['value'][k]['name']
            });
            break;
          }
        }
      }
      return spec;
    },
    // 获取规格详情
    get_spec_detail: function get_spec_detail() {
      var _this2 = this;
      // 获取规格值
      var spec = this.goods_selected_spec();

      // 存在规格的时候是否已完全选择规格
      var sku_count = this.goods_spec_choose.length;
      var active_count = spec.length;
      if (spec.length <= 0 || active_count < sku_count) {
        var buy_number = parseInt(this.buy_number);
        var buy_min_number = parseInt(this.goods.buy_min_number || 1);
        var buy_max_number = parseInt(this.goods.buy_max_number || 0);
        if (buy_number < buy_min_number) {
          buy_number = buy_min_number;
        }
        if (buy_max_number > 0 && buy_number > buy_max_number) {
          buy_number = buy_max_number;
        }
        this.setData({
          goods_spec_base_price: this.goods.price,
          goods_spec_base_original_price: this.goods.original_price || 0,
          goods_spec_base_inventory: this.goods.inventory,
          goods_spec_base_buy_min_number: 0,
          goods_spec_base_buy_max_number: 0,
          buy_number: buy_number
        });
        return false;
      }

      // 获取数据
      var data = this.params;
      data['id'] = this.goods.id;
      data['spec'] = JSON.stringify(spec);
      data['stock'] = this.buy_number;
      uni.request({
        url: app.globalData.get_request_url('specdetail', 'goods'),
        method: 'POST',
        data: data,
        dataType: 'json',
        success: function success(res) {
          if (res.data.code == 0) {
            _this2.goods_spec_detail_back_handle(res.data.data);
          } else {
            app.globalData.showToast(res.data.msg);
          }
        },
        fail: function fail() {
          app.globalData.showToast(_this2.$t('common.internet_error_tips'));
        }
      });
    },
    // 商品规格详情返回数据处理
    goods_spec_detail_back_handle: function goods_spec_detail_back_handle(data) {
      var spec_base = data.spec_base;
      var buy_number = parseInt(this.buy_number);
      var spec_buy_min_number = parseInt(spec_base.buy_min_number || 1);
      var spec_buy_max_number = parseInt(spec_base.buy_max_number || 0);
      if (spec_buy_min_number > 0 && buy_number < spec_buy_min_number) {
        buy_number = spec_buy_min_number;
      }
      if (spec_buy_max_number > 0 && buy_number > spec_buy_max_number) {
        buy_number = spec_buy_max_number;
      }
      this.setData({
        goods_spec_base_price: spec_base.price,
        goods_spec_base_original_price: spec_base.original_price || 0,
        goods_spec_base_inventory: parseInt(spec_base.inventory || 0),
        goods_spec_base_buy_min_number: spec_buy_min_number,
        goods_spec_base_buy_max_number: spec_buy_max_number,
        buy_number: buy_number
      });

      // 调用父级
      this.$emit("BackSuccessEvent", {
        buy_number: this.buy_number,
        base_price: this.goods_spec_base_price,
        base_original_price: this.goods_spec_base_original_price,
        base_inventory: this.goods_spec_base_inventory,
        base_buy_min_number: this.goods_spec_base_buy_min_number,
        base_buy_max_number: this.goods_spec_base_buy_max_number,
        back_data: data
      });
    },
    // 已选的商品规格
    goods_selected_spec: function goods_selected_spec() {
      var spec = [];
      var temp_spec = this.goods_spec_choose;
      for (var i in temp_spec) {
        for (var k in temp_spec[i]['value']) {
          if ((temp_spec[i]['value'][k]['is_active'] || null) != null) {
            spec.push({
              type: temp_spec[i]['name'],
              value: temp_spec[i]['value'][k]['name']
            });
            break;
          }
        }
      }
      return spec;
    },
    // 不能选择规格处理
    spec_handle_dont: function spec_handle_dont(key) {
      var is_init = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var temp_spec = this.goods_spec_choose || [];
      if (temp_spec.length <= 0) {
        return false;
      }

      // 是否不能选择
      key = parseInt(key);
      for (var i in temp_spec) {
        for (var k in temp_spec[i]['value']) {
          if (i > key) {
            temp_spec[i]['value'][k]['is_dont'] = 'spec-dont-choose';
            temp_spec[i]['value'][k]['is_disabled'] = '';
            temp_spec[i]['value'][k]['is_active'] = '';
          } else {
            if (is_init == 1) {
              temp_spec[i]['value'][k]['is_active'] = '';
            }
          }

          // 当只有一个规格的时候
          if (key == 0 && temp_spec.length == 1) {
            temp_spec[i]['value'][k]['is_disabled'] = (temp_spec[i]['value'][k]['is_only_level_one'] || null) != null && parseInt(temp_spec[i]['value'][k]['inventory'] || 0) <= 0 ? 'spec-items-disabled' : '';
          }
        }
      }
      this.setData({
        goods_spec_choose: temp_spec
      });
    },
    // 数量输入事件
    goods_buy_number_blur: function goods_buy_number_blur(e) {
      var number = parseInt(e.detail.value) || 1;
      if (isNaN(number)) {
        number = this.goods.buy_min_number || 1;
      }
      this.goods_buy_number_func(number);
    },
    // 数量操作事件
    goods_buy_number_event: function goods_buy_number_event(e) {
      var type = parseInt(e.currentTarget.dataset.type || 0);
      var temp_number = parseInt(this.buy_number);
      var number = type == 0 ? temp_number - 1 : temp_number + 1;
      this.goods_buy_number_func(number);
    },
    // 数量处理方法
    goods_buy_number_func: function goods_buy_number_func(number) {
      var _this3 = this;
      var buy_min_number = parseInt(this.goods.buy_min_number || 1);
      var buy_max_number = parseInt(this.goods.buy_max_number || 0);
      var spec_buy_min_number = parseInt(this.goods_spec_base_buy_min_number || 0);
      var spec_buy_max_number = parseInt(this.goods_spec_base_buy_max_number || 0);
      var inventory = parseInt(this.goods_spec_base_inventory || 0);
      var inventory_unit = this.goods.inventory_unit;

      // 最小起购数量
      var min = spec_buy_min_number > 0 ? spec_buy_min_number : buy_min_number;
      if (min > 0 && number < min) {
        number = min;
        app.globalData.showToast(this.$t('recommend-detail.recommend-detail.265vyu') + min + inventory_unit);
      }

      // 最大购买数量
      var max = spec_buy_max_number > 0 ? spec_buy_max_number : buy_max_number;
      if (max > 0 && number > max) {
        number = max;
        app.globalData.showToast(this.$t('goods-category.goods-category.z1eh3v') + max + inventory_unit);
      }

      // 是否超过库存数量
      if (number > inventory) {
        number = inventory;
        app.globalData.showToast(this.$t('recommend-detail.recommend-detail.2sis3v') + inventory + inventory_unit);
      }
      this.setData({
        buy_number: number
      });

      // 存在规格的时候是否已完全选择规格
      var spec = this.goods_selected_spec();
      var sku_count = this.goods_spec_choose.length;
      var active_count = spec.length;
      if (sku_count > 0 && active_count < sku_count) {
        return false;
      }

      // 获取数据
      var data = this.params;
      data['id'] = this.goods.id;
      data['spec'] = spec;
      data['stock'] = this.buy_number;
      uni.request({
        url: app.globalData.get_request_url('stock', 'goods'),
        method: 'POST',
        data: data,
        dataType: 'json',
        success: function success(res) {
          if (res.data.code == 0) {
            _this3.goods_spec_detail_back_handle(res.data.data);
          } else {
            app.globalData.showToast(res.data.msg);
          }
        },
        fail: function fail() {
          app.globalData.showToast(_this3.$t('common.internet_error_tips'));
        }
      });
    },
    // 详情图片查看
    goods_detail_images_view_event: function goods_detail_images_view_event(e) {
      var value = e.currentTarget.dataset.value || null;
      if (value != null) {
        uni.previewImage({
          current: value,
          urls: [value]
        });
      }
    },
    // 规格确认事件
    spec_confirm_event: function spec_confirm_event() {
      var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      var user = app.globalData.get_user_info(this, 'spec_confirm_event');
      if (user != false) {
        // 规格
        var temp_data = this.goods_spec_choose;
        var sku_count = temp_data.length;
        var active_count = 0;
        var spec = [];
        if (sku_count > 0) {
          for (var i in temp_data) {
            for (var k in temp_data[i]['value']) {
              if ((temp_data[i]['value'][k]['is_active'] || null) != null) {
                active_count++;
                spec.push({
                  type: temp_data[i]['name'],
                  value: temp_data[i]['value'][k]['name']
                });
              }
            }
          }
          if (active_count < sku_count) {
            app.globalData.showToast(this.$t('goods-detail.goods-detail.6brk57'));
            return false;
          }
        }

        // 操作类型
        var type = e == null ? this.buy_event_type : e.currentTarget.dataset.type || this.buy_event_type;
        var value = e == null ? null : e.currentTarget.dataset.value || null;
        var business = e == null ? null : e.currentTarget.dataset.business || null;
        switch (type) {
          // 展示型、商品页面规格选择展示型 拨打电话操作
          case 'show':
          case 'spec-show':
            app.globalData.call_tel(value || app.globalData.get_config('config.common_app_customer_service_tel'));
            break;

          // 购买
          case 'buy':
            // 进入订单确认页面
            var data = {
              buy_type: 'goods',
              goods_data: encodeURIComponent(_base.default.encode(JSON.stringify([{
                goods_id: this.goods.id,
                stock: this.buy_number,
                spec: spec
              }])))
            };
            // 转换数据
            var data_params = encodeURIComponent(_base.default.encode(JSON.stringify(data)));

            // 是否互联网医院插件-开处方
            if (business == 'plugins-hospital') {
              app.globalData.url_open('/pages/plugins/hospital/prescription/prescription?data=' + data_params);
            } else {
              // 默认进去订单确认页面
              app.globalData.url_open('/pages/buy/buy?data=' + data_params);
            }
            // 关闭弹窗
            this.popup_close_event();
            break;

          // 加入购物车
          case 'cart':
            this.goods_cart_event(spec);
            break;
          default:
            app.globalData.showToast(this.$t('goods-buy.goods-buy.4maexq') + type + ')');
        }
      }
    },
    // 加入购物车事件
    goods_cart_event: function goods_cart_event(spec) {
      var _this4 = this;
      var data = this.params;
      data['goods_id'] = this.goods.id;
      data['spec'] = JSON.stringify(spec);
      data['stock'] = this.buy_number;
      uni.request({
        url: app.globalData.get_request_url('save', 'cart'),
        method: 'POST',
        data: data,
        dataType: 'json',
        success: function success(res) {
          if (res.data.code == 0) {
            // 是否成功提示
            if (_this4.is_success_tips == 1) {
              app.globalData.showToast(res.data.msg, 'success');
            }
            var cart_number = res.data.data.buy_number;

            // 调用父级
            _this4.$emit('CartSuccessEvent', {
              goods_id: _this4.goods.id,
              spec: spec,
              stock: _this4.buy_number,
              cart_number: cart_number,
              back_data: _this4.back_data,
              goods_spec_choose: _this4.goods_spec_choose
            });

            // 是否返回定义来源返回
            if (parseInt(_this4.params.is_opt_buy_status || 0) == 1 && _this4.is_opt_back == 1) {
              setTimeout(function () {
                uni.navigateBack();
              }, 1000);
            } else {
              // 关闭购买弹窗窗口
              _this4.popup_close_event();
            }
          } else {
            if (app.globalData.is_login_check(res.data, _this4, 'spec_confirm_event')) {
              app.globalData.showToast(res.data.msg);
            }
          }
        },
        fail: function fail() {
          app.globalData.showToast(_this4.$t('common.internet_error_tips'));
        }
      });
    }
  }
};
exports.default = _default2;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-alipay/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 1596:
/*!*******************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-buy/goods-buy.vue?vue&type=style&index=0&lang=css& ***!
  \*******************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./goods-buy.vue?vue&type=style&index=0&lang=css& */ 1597);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1597:
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-buy/goods-buy.vue?vue&type=style&index=0&lang=css& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

}]);
;(my["webpackJsonp"] = my["webpackJsonp"] || []).push([
    'components/goods-buy/goods-buy-create-component',
    {
        'components/goods-buy/goods-buy-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('1')['createComponent'](__webpack_require__(1591))
        })
    },
    [['components/goods-buy/goods-buy-create-component']]
]);
