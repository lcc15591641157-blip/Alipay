;my.defineComponent || (my.defineComponent = Component);(my["webpackJsonp"] = my["webpackJsonp"] || []).push([["components/goods-list/goods-list"],{

/***/ 1551:
/*!************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-list/goods-list.vue ***!
  \************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./goods-list.vue?vue&type=template&id=108270a4& */ 1552);
/* harmony import */ var _goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./goods-list.vue?vue&type=script&lang=js& */ 1554);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 52);

var renderjs




/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__["render"],
  _goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "components/goods-list/goods-list.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 1552:
/*!*******************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-list/goods-list.vue?vue&type=template&id=108270a4& ***!
  \*******************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./goods-list.vue?vue&type=template&id=108270a4& */ 1553);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_template_id_108270a4___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 1553:
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-list/goods-list.vue?vue&type=template&id=108270a4& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    (_vm.data || null) != null &&
    (_vm.data.goods_list || null) != null &&
    _vm.data.goods_list.length > 0 &&
    ((_vm.data.title || null) != null ||
      (_vm.data.vice_title || null) != null) &&
    (_vm.data[_vm.propMoreUrlKey] || null) != null
      ? _vm.$t("common.more")
      : null
  var l1 =
    (_vm.data || null) != null &&
    (_vm.data.goods_list || null) != null &&
    _vm.data.goods_list.length > 0 &&
    (_vm.data.style_type || 0) == 0
      ? _vm.__map(_vm.data.goods_list, function (item, index) {
          var $orig = _vm.__get_orig(item)
          var l0 =
            (_vm.propLabel || null) != null && _vm.propLabel.data.length > 0
              ? _vm.__map(_vm.propLabel.data, function (lv, li) {
                  var $orig = _vm.__get_orig(lv)
                  var g0 =
                    (lv.goods_ids || null) != null &&
                    lv.goods_ids.indexOf(item.id) != -1
                  return {
                    $orig: $orig,
                    g0: g0,
                  }
                })
              : null
          return {
            $orig: $orig,
            l0: l0,
          }
        })
      : null
  var l3 =
    (_vm.data || null) != null &&
    (_vm.data.goods_list || null) != null &&
    _vm.data.goods_list.length > 0 &&
    !((_vm.data.style_type || 0) == 0) &&
    _vm.data.style_type == 1
      ? _vm.__map(_vm.data.goods_list, function (item, index) {
          var $orig = _vm.__get_orig(item)
          var l2 =
            (_vm.propLabel || null) != null && _vm.propLabel.data.length > 0
              ? _vm.__map(_vm.propLabel.data, function (lv, li) {
                  var $orig = _vm.__get_orig(lv)
                  var g1 =
                    (lv.goods_ids || null) != null &&
                    lv.goods_ids.indexOf(item.id) != -1
                  return {
                    $orig: $orig,
                    g1: g1,
                  }
                })
              : null
          return {
            $orig: $orig,
            l2: l2,
          }
        })
      : null
  var l5 =
    (_vm.data || null) != null &&
    (_vm.data.goods_list || null) != null &&
    _vm.data.goods_list.length > 0 &&
    !((_vm.data.style_type || 0) == 0) &&
    !(_vm.data.style_type == 1) &&
    _vm.data.style_type == 2
      ? _vm.__map(_vm.data.goods_list, function (item, index) {
          var $orig = _vm.__get_orig(item)
          var l4 =
            (_vm.propLabel || null) != null && _vm.propLabel.data.length > 0
              ? _vm.__map(_vm.propLabel.data, function (lv, li) {
                  var $orig = _vm.__get_orig(lv)
                  var g2 =
                    (lv.goods_ids || null) != null &&
                    lv.goods_ids.indexOf(item.id) != -1
                  return {
                    $orig: $orig,
                    g2: g2,
                  }
                })
              : null
          return {
            $orig: $orig,
            l4: l4,
          }
        })
      : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m0: m0,
        l1: l1,
        l3: l3,
        l5: l5,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 1554:
/*!*************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-list/goods-list.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./goods-list.vue?vue&type=script&lang=js& */ 1555);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_goods_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1555:
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/components/goods-list/goods-list.vue?vue&type=script&lang=js& ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 3);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 10));
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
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
var componentBadge = function componentBadge() {
  __webpack_require__.e(/*! require.ensure | components/badge/badge */ "components/badge/badge").then((function () {
    return resolve(__webpack_require__(/*! @/components/badge/badge */ 1496));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentGoodsBuy = function componentGoodsBuy() {
  Promise.all(/*! require.ensure | components/goods-buy/goods-buy */[__webpack_require__.e("common/vendor"), __webpack_require__.e("components/goods-buy/goods-buy")]).then((function () {
    return resolve(__webpack_require__(/*! @/components/goods-buy/goods-buy */ 1591));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentCartParaCurve = function componentCartParaCurve() {
  __webpack_require__.e(/*! require.ensure | components/cart-para-curve/cart-para-curve */ "components/cart-para-curve/cart-para-curve").then((function () {
    return resolve(__webpack_require__(/*! @/components/cart-para-curve/cart-para-curve */ 1605));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var _default2 = {
  data: function data() {
    return {
      theme_view: app.globalData.get_theme_value_view(),
      data: null,
      is_show_cart: false,
      theme_color: app.globalData.get_theme_color(),
      grid_btn_config: {
        bg_color: '#D8D8D8',
        color: '#fff',
        name: this.$t('goods-list.goods-list.nr77jf'),
        disabled: false,
        border_radius: '24rpx',
        padding: '6rpx 16rpx',
        font_size: '24rpx'
      }
    };
  },
  components: {
    componentBadge: componentBadge,
    componentGoodsBuy: componentGoodsBuy,
    componentCartParaCurve: componentCartParaCurve
  },
  props: {
    // 价格符号
    propCurrencySymbol: {
      type: String,
      default: app.globalData.currency_symbol()
    },
    // 列表数据
    propData: {
      type: [Array, Object],
      default: []
    },
    // 模式2默认class
    propStyleTypeTowClass: {
      type: String,
      default: 'bg-white border-radius-main padding-main spacing-mb'
    },
    // 更多url地址
    propMoreUrlKey: {
      type: String,
      default: 'url'
    },
    // 关键字url地址
    propKeywordsUrl: {
      type: String,
      default: '/pages/goods-search/goods-search?keywords='
    },
    // 滚动自动播放
    propIsAutoPlay: {
      type: Boolean,
      default: true
    },
    // 标签数据
    propLabel: {
      type: [Array, Object, String],
      default: null
    },
    // 展示加购抛物线
    propIsCartParaCurve: {
      type: Boolean,
      default: false
    },
    // 展示价格icon图标
    propIsShowPriceIcon: {
      type: Boolean,
      default: false
    },
    // 展示价格字段
    propPriceField: {
      type: String,
      default: 'min_price'
    },
    // 来源
    propSource: {
      type: String,
      default: ''
    },
    // 当开启时以前的按钮将失效
    propIsOpenGridBtnSet: {
      type: Boolean,
      default: false
    },
    // 九宫格 按钮样式, ----- 需要和propIsOpenGridBtnSet一起使用
    propGridBtnConfig: {
      type: Object,
      default: function _default() {
        return {};
      }
    },
    // 是否开启购物车按钮  ------ 滚动使用
    propOpenCart: {
      type: Boolean,
      default: true
    },
    // 是否开启购物车数量同步到底部导航
    propIsCartNumberTabBarBadgeSync: {
      type: Boolean,
      default: true
    }
  },
  // 属性值改变监听
  watch: {
    // 数据
    propData: function propData(value, old_value) {
      this.setData({
        data: value
      });
    },
    propIsOpenGridBtnSet: function propIsOpenGridBtnSet(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.setData({
          grid_btn_config: Object.assign({}, this.grid_btn_config, this.propGridBtnConfig)
        });
      }
    }
  },
  // 页面被展示
  created: function created() {
    var is_app_mourning = app.globalData.is_app_mourning();
    var is_show_cart = app.globalData.data.is_goods_list_show_cart_opt == 1 ? is_app_mourning && this.propSource == 'index' ? false : true : false;
    this.setData({
      data: this.propData,
      is_show_cart: is_show_cart,
      grid_btn_config: Object.assign({}, this.grid_btn_config, this.propGridBtnConfig)
    });
  },
  methods: {
    // 加入购物车
    goods_cart_event: function goods_cart_event(e) {
      if ((this.$refs.goods_buy || null) != null) {
        var index = e.currentTarget.dataset.index || 0;
        var goods = this.propData.goods_list[index];
        // 开启购物车抛物线效果则展示提示操作
        var is_success_tips = this.propIsCartParaCurve ? 0 : 1;
        this.$refs.goods_buy.init(goods, {
          buy_event_type: 'cart',
          is_direct_cart: 1,
          is_success_tips: is_success_tips
        }, {
          index: index,
          pos: e
        });
      }
    },
    // 加入购物车成功回调
    goods_cart_back_event: function goods_cart_back_event(e) {
      // 增加数量
      var back = e.back_data;
      var new_data = this.data;
      var goods = new_data['goods_list'][back.index];
      goods['user_cart_count'] = parseInt(goods['user_cart_count'] || 0) + parseInt(e.stock);
      if (goods['user_cart_count'] > 99) {
        goods['user_cart_count'] = '99+';
      }
      new_data['goods_list'][back.index] = goods;
      this.setData({
        data: new_data
      });

      // 抛物线
      if (this.propIsCartParaCurve && (this.$refs.cart_para_curve || null) != null) {
        this.$refs.cart_para_curve.init(null, back.pos, goods.images);
      }

      // 购物车总数
      var cart_total = e.cart_number || 0;

      // 购物车导航角标
      if (this.propIsCartNumberTabBarBadgeSync) {
        app.globalData.set_tab_bar_badge('cart', cart_total);
      }

      // 当前页面
      var page = app.globalData.current_page().split('?');
      switch (page[0]) {
        // 商品详情页面
        case 'pages/goods-detail/goods-detail':
        // 商品搜索
        case 'pages/goods-search/goods-search':
          var res = app.globalData.get_page_object(page[0]);
          if (res.length > 0) {
            for (var i in res) {
              res[i].$vm.goods_cart_count_handle(cart_total);
            }
          }
          break;
      }
      this.$emit('CartSuccessEvent', _objectSpread(_objectSpread({}, e), {
        goods_list: new_data.goods_list,
        goods: goods
      }));
    },
    // 商品事件
    goods_event: function goods_event(e) {
      // 商品数据缓存处理
      var goods = this.data.goods_list[e.currentTarget.dataset.index];
      app.globalData.goods_data_cache_handle(goods.id, goods);

      // 调用公共打开url地址
      app.globalData.url_event(e);
    },
    // url事件
    url_event: function url_event(e) {
      app.globalData.url_event(e);
    },
    // 购物车角标变化回调
    goods_badge_change: function goods_badge_change() {
      this.$emit('goods_badge_change');
    }
  }
};
exports.default = _default2;

/***/ })

}]);
;(my["webpackJsonp"] = my["webpackJsonp"] || []).push([
    'components/goods-list/goods-list-create-component',
    {
        'components/goods-list/goods-list-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('1')['createComponent'](__webpack_require__(1551))
        })
    },
    [['components/goods-list/goods-list-create-component']]
]);
