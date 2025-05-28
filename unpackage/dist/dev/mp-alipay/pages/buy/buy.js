(my["webpackJsonp"] = my["webpackJsonp"] || []).push([["pages/buy/buy"],{

/***/ 113:
/*!************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/main.js?{"page":"pages%2Fbuy%2Fbuy"} ***!
  \************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 3);
__webpack_require__(/*! uni-pages */ 22);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 21));
var _buy = _interopRequireDefault(__webpack_require__(/*! ./pages/buy/buy.vue */ 114));
// @ts-ignore
my.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_buy.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-alipay/dist/index.js */ 1)["createPage"]))

/***/ }),

/***/ 114:
/*!*****************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/buy/buy.vue ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./buy.vue?vue&type=template&id=63838ed8& */ 115);
/* harmony import */ var _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./buy.vue?vue&type=script&lang=js& */ 117);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./buy.vue?vue&type=style&index=0&lang=css& */ 119);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 52);

var renderjs





/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__["render"],
  _buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/buy/buy.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 115:
/*!************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/buy/buy.vue?vue&type=template&id=63838ed8& ***!
  \************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=template&id=63838ed8& */ 116);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_63838ed8___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 116:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/buy/buy.vue?vue&type=template&id=63838ed8& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
  var m0 = _vm.buy_site_model_value == 4 ? _vm.$t("buy.buy.l1c8q6") : null
  var m1 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    _vm.buy_site_model_value != 3 &&
    !(_vm.address != null) &&
    _vm.buy_site_model_value == 2
      ? _vm.$t("buy.buy.wq7gnb")
      : null
  var m2 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    _vm.buy_site_model_value != 3 &&
    !(_vm.address != null) &&
    !(_vm.buy_site_model_value == 2)
      ? _vm.$t("buy.buy.6rk813")
      : null
  var m3 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (((_vm.buy_extraction_contact_info || null) != null &&
      (_vm.buy_extraction_contact_info.is_write || false) == true) ||
      ((_vm.buy_datetime_info || null) != null &&
        (_vm.buy_datetime_info.is_select || false) == true)) &&
    (_vm.buy_extraction_contact_info || null) != null &&
    (_vm.buy_extraction_contact_info.is_write || false) == true
      ? _vm.$t("buy.buy.df3raf")
      : null
  var m4 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (((_vm.buy_extraction_contact_info || null) != null &&
      (_vm.buy_extraction_contact_info.is_write || false) == true) ||
      ((_vm.buy_datetime_info || null) != null &&
        (_vm.buy_datetime_info.is_select || false) == true)) &&
    (_vm.buy_extraction_contact_info || null) != null &&
    (_vm.buy_extraction_contact_info.is_write || false) == true
      ? _vm.$t("user-address-save.user-address-save.65507o")
      : null
  var m5 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (((_vm.buy_extraction_contact_info || null) != null &&
      (_vm.buy_extraction_contact_info.is_write || false) == true) ||
      ((_vm.buy_datetime_info || null) != null &&
        (_vm.buy_datetime_info.is_select || false) == true)) &&
    (_vm.buy_extraction_contact_info || null) != null &&
    (_vm.buy_extraction_contact_info.is_write || false) == true
      ? _vm.$t("buy.buy.hjwerf")
      : null
  var m6 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (((_vm.buy_extraction_contact_info || null) != null &&
      (_vm.buy_extraction_contact_info.is_write || false) == true) ||
      ((_vm.buy_datetime_info || null) != null &&
        (_vm.buy_datetime_info.is_select || false) == true)) &&
    (_vm.buy_extraction_contact_info || null) != null &&
    (_vm.buy_extraction_contact_info.is_write || false) == true
      ? _vm.$t("user-address-save.user-address-save.65507o")
      : null
  var l1 =
    !(_vm.buy_site_model_value == 4) && _vm.goods_list.length > 0
      ? _vm.__map(_vm.goods_list, function (group, index) {
          var $orig = _vm.__get_orig(group)
          var m7 =
            (group.lng || 0) != 0 && (group.lat || 0) != 0
              ? _vm.$t("buy.buy.o7722q")
              : null
          var m8 =
            (group.plugins_freightfee_data || null) != null &&
            (group.plugins_freightfee_data.default || null) != null &&
            (group.plugins_freightfee_data.fee_list || null) != null &&
            group.plugins_freightfee_data.fee_list.length > 0
              ? _vm.$t("buy.buy.876tgh")
              : null
          var m9 =
            (_vm.plugins_coupon_data || null) != null &&
            (_vm.plugins_coupon_data[index] || null) != null &&
            (_vm.plugins_coupon_data[index].coupon_data || null) != null &&
            (_vm.plugins_coupon_data[index].coupon_data.coupon_list || null) !=
              null &&
            _vm.plugins_coupon_data[index].coupon_data.coupon_list.length > 0
              ? _vm.$t("buy.buy.45ovhs")
              : null
          var m10 =
            (_vm.plugins_coupon_data || null) != null &&
            (_vm.plugins_coupon_data[index] || null) != null &&
            (_vm.plugins_coupon_data[index].coupon_data || null) != null &&
            (_vm.plugins_coupon_data[index].coupon_data.coupon_list || null) !=
              null &&
            _vm.plugins_coupon_data[index].coupon_data.coupon_list.length > 0 &&
            !(
              (_vm.plugins_choice_coupon_value || null) != null &&
              (_vm.plugins_choice_coupon_value[group.id] || null) != null
            )
              ? _vm.$t("buy.buy.553mxo")
              : null
          var l0 =
            (_vm.plugins_realstore_data || null) != null &&
            (_vm.plugins_realstore_data.user_card || null) != null &&
            (_vm.plugins_realstore_data["user_card"][group.id] || null) != null
              ? _vm.__map(
                  _vm.plugins_realstore_data["user_card"][group.id]["data"],
                  function (item, index2) {
                    var $orig = _vm.__get_orig(item)
                    var m11 = _vm.$t("buy.buy.58rs1a")
                    return {
                      $orig: $orig,
                      m11: m11,
                    }
                  }
                )
              : null
          return {
            $orig: $orig,
            m7: m7,
            m8: m8,
            m9: m9,
            m10: m10,
            l0: l0,
          }
        })
      : null
  var m12 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (_vm.plugins_points_data || null) != null &&
    ((_vm.plugins_points_data.discount_price || 0) > 0 ||
      (_vm.plugins_points_data.is_support_goods_exchange || 0) == 1) &&
    (_vm.plugins_points_data.discount_price || 0) > 0 &&
    !(_vm.plugins_points_data.discount_type == 1)
      ? _vm.$t("buy.buy.33fugm")
      : null
  var m13 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (_vm.plugins_points_data || null) != null &&
    ((_vm.plugins_points_data.discount_price || 0) > 0 ||
      (_vm.plugins_points_data.is_support_goods_exchange || 0) == 1) &&
    (_vm.plugins_points_data.discount_price || 0) > 0 &&
    !(_vm.plugins_points_data.discount_type == 1)
      ? _vm.$t("buy.buy.80y7sv")
      : null
  var m14 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (_vm.plugins_points_data || null) != null &&
    ((_vm.plugins_points_data.discount_price || 0) > 0 ||
      (_vm.plugins_points_data.is_support_goods_exchange || 0) == 1) &&
    (_vm.plugins_points_data.discount_price || 0) > 0 &&
    !(_vm.plugins_points_data.discount_type == 1)
      ? _vm.$t("common.confirm")
      : null
  var m15 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (_vm.plugins_points_data || null) != null &&
    ((_vm.plugins_points_data.discount_price || 0) > 0 ||
      (_vm.plugins_points_data.is_support_goods_exchange || 0) == 1) &&
    (_vm.plugins_points_data.discount_price || 0) > 0 &&
    !(_vm.plugins_points_data.discount_type == 1)
      ? _vm.$t("buy.buy.4di4i2")
      : null
  var m16 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    _vm.user_note_status
      ? _vm.$t("buy.buy.2rhko1")
      : null
  var m17 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    !_vm.user_note_status
      ? _vm.user_note_value || _vm.$t("buy.buy.2rhko1")
      : null
  var m18 =
    !(_vm.buy_site_model_value == 4) &&
    _vm.goods_list.length > 0 &&
    (_vm.plugins_intellectstools_data || null) != null &&
    (_vm.plugins_intellectstools_data.note_fast_data || null) != null
      ? _vm.$t("buy.buy.q7jq76")
      : null
  var m19 =
    !(_vm.buy_site_model_value == 4) && _vm.goods_list.length > 0
      ? _vm.$t("buy.buy.wx78ju")
      : null
  var m20 =
    !(_vm.buy_site_model_value == 4) && _vm.goods_list.length > 0
      ? _vm.$t("buy.buy.4884hk")
      : null
  var m21 =
    !(_vm.buy_site_model_value == 4) && _vm.plugins_coupon_list.length > 0
      ? _vm.$t("buy.buy.2c3i88")
      : null
  var l2 =
    !(_vm.buy_site_model_value == 4) && _vm.plugins_coupon_list.length > 0
      ? _vm.__map(_vm.plugins_coupon_list, function (item, index) {
          var $orig = _vm.__get_orig(item)
          var m22 = (item.is_active || 0) == 1 ? _vm.$t("buy.buy.g2vt78") : null
          var m23 = !((item.is_active || 0) == 1)
            ? _vm.$t("buy.buy.inyxpx")
            : null
          return {
            $orig: $orig,
            m22: m22,
            m23: m23,
          }
        })
      : null
  var m24 = !(_vm.buy_site_model_value == 4) ? _vm.$t("buy.buy.8vqfp3") : null
  var l3 =
    !(_vm.buy_site_model_value == 4) &&
    (_vm.plugins_realstore_data || null) != null &&
    (_vm.plugins_realstore_data.user_card || null) != null &&
    (_vm.plugins_realstore_data["user_card"][
      _vm.popup_plugins_realstore_group_id
    ] || null) != null
      ? _vm.__map(
          _vm.plugins_realstore_data["user_card"][
            _vm.popup_plugins_realstore_group_id
          ]["data"][_vm.popup_plugins_realstore_card_index]["user_card"],
          function (item, index) {
            var $orig = _vm.__get_orig(item)
            var m25 = _vm.$t("buy.buy.0pgsrm")
            var m26 = _vm.$t("buy.buy.70u2vy")
            var m27 =
              (item.is_active || 0) == 1 ? _vm.$t("buy.buy.g2vt78") : null
            var m28 = !((item.is_active || 0) == 1)
              ? _vm.$t("buy.buy.inyxpx")
              : null
            return {
              $orig: $orig,
              m25: m25,
              m26: m26,
              m27: m27,
              m28: m28,
            }
          }
        )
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
        l1: l1,
        m12: m12,
        m13: m13,
        m14: m14,
        m15: m15,
        m16: m16,
        m17: m17,
        m18: m18,
        m19: m19,
        m20: m20,
        m21: m21,
        l2: l2,
        m24: m24,
        l3: l3,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 117:
/*!******************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/buy/buy.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=script&lang=js& */ 118);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 118:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/buy/buy.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
var componentCommon = function componentCommon() {
  __webpack_require__.e(/*! require.ensure | components/common/common */ "components/common/common").then((function () {
    return resolve(__webpack_require__(/*! @/components/common/common */ 1449));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentPopup = function componentPopup() {
  __webpack_require__.e(/*! require.ensure | components/popup/popup */ "components/popup/popup").then((function () {
    return resolve(__webpack_require__(/*! @/components/popup/popup */ 1598));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentNoData = function componentNoData() {
  __webpack_require__.e(/*! require.ensure | components/no-data/no-data */ "components/no-data/no-data").then((function () {
    return resolve(__webpack_require__(/*! @/components/no-data/no-data */ 1503));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentTimeSelect = function componentTimeSelect() {
  __webpack_require__.e(/*! require.ensure | pages/common/components/time-select/time-select */ "pages/common/components/time-select/time-select").then((function () {
    return resolve(__webpack_require__(/*! @/pages/common/components/time-select/time-select */ 1711));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentPayment = function componentPayment() {
  Promise.all(/*! require.ensure | components/payment/payment */[__webpack_require__.e("common/vendor"), __webpack_require__.e("components/payment/payment")]).then((function () {
    return resolve(__webpack_require__(/*! @/components/payment/payment */ 1718));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentBuyOrdergoodsform = function componentBuyOrdergoodsform() {
  __webpack_require__.e(/*! require.ensure | pages/plugins/ordergoodsform/components/buy-ordergoodsform/buy-ordergoodsform */ "pages/plugins/ordergoodsform/components/buy-ordergoodsform/buy-ordergoodsform").then((function () {
    return resolve(__webpack_require__(/*! @/pages/plugins/ordergoodsform/components/buy-ordergoodsform/buy-ordergoodsform */ 1725));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var common_static_url = app.globalData.get_static_url('common');
var _default = {
  data: function data() {
    return {
      theme_view: app.globalData.get_theme_value_view(),
      theme_color: app.globalData.get_theme_color(),
      common_static_url: common_static_url,
      data_list_loding_status: 1,
      buy_submit_disabled_status: false,
      data_list_loding_msg: '',
      bottom_fixed_style: '',
      params: null,
      payment_list: [],
      payment_index: -1,
      payment_id: 0,
      goods_list: [],
      address: null,
      address_id: null,
      total_price: 0,
      user_note_value: '',
      user_note_status: false,
      is_first: 1,
      common_site_type: 0,
      extraction_address: [],
      // 是否门店模式
      is_realstore_model: false,
      // 站点类型模式
      buy_site_model_active_index: 0,
      buy_site_model_value: -1,
      buy_site_model_list: [],
      // 基础配置
      currency_symbol: app.globalData.currency_symbol(),
      common_order_is_booking: 0,
      // 下单时间选择
      buy_datetime_info: {},
      // 自提客户名称和电话
      buy_extraction_contact_info: {},
      // 订单是否已进入支付
      is_order_submit_payment: 0,
      // 优惠劵
      plugins_coupon_data: null,
      plugins_coupon_list: [],
      plugins_use_coupon_ids: [],
      plugins_choice_coupon_value: [],
      popup_plugins_coupon_status: false,
      popup_plugins_coupon_index: null,
      // 积分
      plugins_points_data: null,
      actual_use_integral: 0,
      plugins_points_status: false,
      // 门店
      plugins_realstore_data: null,
      plugins_choice_realstore_value: {},
      popup_plugins_realstore_status: false,
      popup_plugins_realstore_group_id: 0,
      popup_plugins_realstore_card_index: 0,
      // 智能工具箱
      plugins_intellectstools_data: null,
      // 运费
      plugins_freightfee_choice_data: {},
      // 虚拟币
      plugins_coin_data: null,
      plugins_coin_is_valid: false,
      plugins_coin_payment_id: 0,
      // 支付弹窗参数
      pay_url: '',
      qrcode_url: '',
      // 前往支付页面携带的参数
      to_page_back: {
        title: this.$t('buy.buy.718tux'),
        page: '/pages/user-order/user-order'
      },
      // 支付失败跳转的页面
      to_fail_page: '/pages/user-order/user-order',
      // 现金--跳转指定页面
      to_appoint_page: '/pages/user-order/user-order'
    };
  },
  components: {
    componentCommon: componentCommon,
    componentPopup: componentPopup,
    componentNoData: componentNoData,
    componentTimeSelect: componentTimeSelect,
    componentPayment: componentPayment,
    componentBuyOrdergoodsform: componentBuyOrdergoodsform
  },
  onLoad: function onLoad(params) {
    // 调用公共事件方法
    app.globalData.page_event_onload_handle(params);

    // 下单参数处理
    // params.data 参数 urlencode(base64_encode(json字符串))
    // buy_type 下单类型（goods 立即购买、cart 购物车）
    // goods_data 下单商品urlencode(base64_encode(json字符串[{goods_id,stock,spec}]))
    // params['data'] = '{"buy_type":"goods","goods_data":"W3siZ29vZHNfaWQiOiI5Iiwic3RvY2siOjEsInNwZWMiOlt7InR5cGUiOiLpopzoibIiLCJ2YWx1ZSI6IueyieiJsiJ9LHsidHlwZSI6IuWwuueggSIsInZhbHVlIjoiTCJ9XX1"}';
    // ids 购物车主键ids
    if ((params.data || null) != null) {
      params = JSON.parse(_base.default.decode(decodeURIComponent(params.data)));
    }

    // 设置参数
    this.setData({
      params: params,
      is_realstore_model: (params.realstore_id || null) != null,
      plugins_points_status: app.globalData.get_config('plugins_base.points.data.is_default_use_points', null) == 1,
      pay_url: app.globalData.get_request_url('pay', 'order'),
      qrcode_url: app.globalData.get_request_url('paycheck', 'order')
    });

    // 删除地址缓存
    uni.removeStorageSync(app.globalData.data.cache_buy_user_address_select_key);
  },
  onShow: function onShow() {
    // 调用公共事件方法
    app.globalData.page_event_onshow_handle();

    // 数据加载
    this.init();

    // 初始化配置
    this.init_config();

    // 公共onshow事件
    if ((this.$refs.common || null) != null) {
      this.$refs.common.on_show();
    }

    // 分享菜单处理
    app.globalData.page_share_handle();
  },
  // 下拉刷新
  onPullDownRefresh: function onPullDownRefresh() {
    this.init();
  },
  methods: {
    // 初始化配置
    init_config: function init_config(status) {
      if ((status || false) == true) {
        this.setData({
          currency_symbol: app.globalData.get_config('currency_symbol'),
          common_order_is_booking: app.globalData.get_config('config.common_order_is_booking'),
          plugins_points_status: app.globalData.get_config('plugins_base.points.data.is_default_use_points', null) == 1
        });
      } else {
        app.globalData.is_config(this, 'init_config');
      }
    },
    // 获取数据
    init: function init() {
      var _this = this;
      // 订单是否已经提交进入支付
      if (this.is_order_submit_payment == 1) {
        uni.stopPullDownRefresh();
        return false;
      }
      // 订单参数信息是否正确
      if (this.params == null) {
        this.setData({
          data_list_loding_status: 2,
          data_list_loding_msg: this.$t('buy.buy.p7e91u')
        });
        uni.stopPullDownRefresh();
        return false;
      }

      // 本地缓存地址
      if (this.is_first == 0) {
        var cache_address = uni.getStorageSync(app.globalData.data.cache_buy_user_address_select_key);
        if ((cache_address || null) != null) {
          this.setData({
            address: cache_address,
            address_id: cache_address.id
          });
        }
      }

      // 是否门店订单
      if (this.is_realstore_model) {
        var realstore_order_page = '/pages/plugins/realstore/orderallot-list/orderallot-list';
        this.setData({
          to_page_back: {
            title: this.$t('buy.buy.4is2ak'),
            page: realstore_order_page
          },
          // 支付失败跳转的页面
          to_fail_page: realstore_order_page,
          // 现金--跳转指定页面
          to_appoint_page: realstore_order_page
        });
      }

      // 加载loding
      if (this.is_first == 0) {
        uni.showLoading({
          title: this.$t('common.loading_in_text')
        });
      }
      this.setData({
        data_list_loding_status: 1
      });
      var data = this.params;
      data['address_id'] = this.address_id;
      data['payment_id'] = this.payment_id;
      data['site_model'] = this.buy_site_model_value;
      uni.request({
        url: app.globalData.get_request_url('index', 'buy'),
        method: 'POST',
        data: this.request_data_ext_params_merge(data),
        dataType: 'json',
        success: function success(res) {
          uni.stopPullDownRefresh();
          if (_this.is_first == 0) {
            uni.hideLoading();
          }
          if (res.data.code == 0) {
            var data = res.data.data;

            // 基础数据
            _this.setData({
              currency_symbol: data.currency_symbol || app.globalData.currency_symbol(),
              payment_list: data.payment_list || []
            });

            // 首次
            if (_this.is_first == 1) {
              // 赋值默认支付方式
              var default_payment_id = parseInt(data.default_payment_id || 0);
              if (_this.payment_list.length > 0 && default_payment_id > 0) {
                var temp_payment_ids = _this.payment_list.map(function (item) {
                  return item.id;
                });
                if (temp_payment_ids.indexOf(default_payment_id) != -1) {
                  _this.setData({
                    payment_id: default_payment_id
                  });
                }
              }
            }

            // 订单是否已提交、直接进入支付页面
            if ((data.is_order_submit || 0) == 1) {
              _this.buy_submit_response_handle(res.data);
              return false;
            }

            // 处理订单初始化数据
            if (data.goods_list.length == 0) {
              _this.setData({
                data_list_loding_status: 0
              });
            } else {
              // 下单选择时间
              var data_dt = _this.buy_datetime_info || {};
              var temp_dt = data.buy_datetime_info || {};
              var datetime = {
                // 是否开启时间选择
                is_select: parseInt(temp_dt.is_select || 0) == 1,
                // 是否必选
                required: parseInt(temp_dt.required || 0) == 1,
                // 状态
                status: data_dt.status || parseInt(temp_dt.status || 0) == 1 || false,
                // 默认值
                value: data_dt.value || temp_dt.value || '',
                // 标题
                title: temp_dt.title || _this.$t('buy.buy.s7rr5s'),
                // 占位文本及标题
                placeholder: temp_dt.placeholder || _this.$t('buy.buy.1fi842'),
                // 天起始时间
                time_start: temp_dt.time_start || '',
                // 天结束时间
                time_end: temp_dt.time_end || '',
                // 随机类型（区间还是固定时间, 0或1）
                range_type: temp_dt.range_type == undefined || parseInt(temp_dt.range_type || 0) == 1,
                // 可选最大天数
                range_day: parseInt(temp_dt.range_day || 2),
                // 禁止选择的时间
                disabled: temp_dt.disabled || '',
                // 未选择错误提示
                error_msg: temp_dt.error_msg || _this.$t('buy.buy.q8u066')
              };

              // 自提客户信息
              var data_ct = _this.buy_extraction_contact_info || {};
              var temp_ct = data.buy_extraction_contact_info || {};
              var extraction_contact = {
                is_write: parseInt(temp_ct.is_write || 0) == 1,
                // 状态
                status: data_ct.status || (temp_ct.status || 0) == 1 || false,
                // 默认值、姓名和电话
                name: data_ct.name || temp_ct.name || '',
                tel: data_ct.tel || temp_ct.tel || '',
                // 是否必选
                required: parseInt(temp_ct.required || 0) == 1,
                // 未选择错误提示
                error_msg: temp_ct.error_msg || _this.$t('buy.buy.8fghje')
              };

              // 商品数据处理
              var goods_list = data.goods_list;
              for (var i in goods_list) {
                // 扩展数据处理，
                var temp_extension_data = [];
                if ((goods_list[i]['order_base'] || null) != null && (goods_list[i]['order_base']['extension_data'] || null) != null) {
                  var temp_ext = goods_list[i]['order_base']['extension_data'];
                  for (var t in temp_ext) {
                    if (temp_ext[t]['is_buy_show'] == undefined || temp_ext[t]['is_buy_show'] == 1) {
                      temp_extension_data.push(temp_ext[t]);
                    }
                  }
                }
                goods_list[i]['order_base']['extension_data'] = temp_extension_data;
              }

              // 设置数据
              var plugins_coin_data = data.plugins_coin_data || null;
              _this.setData({
                goods_list: goods_list,
                total_price: data.base.actual_price,
                data_list_loding_status: 3,
                common_site_type: data.common_site_type || 0,
                buy_site_model_value: data.base.site_model || 0,
                extraction_address: data.base.extraction_address || [],
                buy_site_model_list: data.buy_site_model_list || [],
                buy_datetime_info: datetime,
                buy_extraction_contact_info: extraction_contact,
                plugins_coupon_data: data.plugins_coupon_data || null,
                plugins_points_data: data.plugins_points_data || null,
                plugins_realstore_data: data.plugins_realstore_data || null,
                plugins_intellectstools_data: data.plugins_intellectstools_data || null,
                plugins_coin_data: plugins_coin_data,
                plugins_coin_is_valid: plugins_coin_data != null && (plugins_coin_data.accounts_list || null) != null && plugins_coin_data.accounts_list.length > 0
              });

              // 非门店模式则赋值指定的类型模式
              if (_this.is_first == 1) {
                if (_this.buy_site_model_list.length > 0) {
                  for (var i in _this.buy_site_model_list) {
                    if (_this.buy_site_model_list[i]['value'] == _this.buy_site_model_value) {
                      _this.setData({
                        buy_site_model_active_index: i
                      });
                    }
                  }
                }
              }

              // 可使用积分数量
              if (_this.plugins_points_data != null && _this.is_first == 1) {
                _this.setData({
                  actual_use_integral: _this.plugins_points_data.use_integral || ''
                });
              }

              // 优惠劵选择处理
              if ((data.plugins_coupon_data || null) != null) {
                var plugins_choice_coupon_value = [];
                for (var i in data.plugins_coupon_data) {
                  var cupk = data.plugins_coupon_data[i]['warehouse_id'];
                  if ((data.plugins_coupon_data[i]['coupon_data']['coupon_choice'] || null) != null) {
                    plugins_choice_coupon_value[cupk] = data.plugins_coupon_data[i]['coupon_data']['coupon_choice']['coupon']['desc'];
                  } else {
                    var coupon_count = (data.plugins_coupon_data[i]['coupon_data']['coupon_list'] || null) != null ? data.plugins_coupon_data[i]['coupon_data'].coupon_list.length : 0;
                    plugins_choice_coupon_value[cupk] = coupon_count > 0 ? _this.$t('buy.buy.hw4l5m') + coupon_count + _this.$t('buy.buy.5iuqow') : _this.$t('buy.buy.4rb08b');
                  }
                }
                _this.setData({
                  plugins_choice_coupon_value: plugins_choice_coupon_value
                });
              }

              // 地址
              _this.setData({
                address: data.base.address || null,
                address_id: (data.base.address || null) != null ? data.base.address.id : null
              });
              uni.setStorage({
                key: app.globalData.data.cache_buy_user_address_select_key,
                data: data.base.address || null
              });

              // 非首次状态
              _this.setData({
                is_first: 0
              });
            }
          } else {
            _this.setData({
              data_list_loding_status: 2,
              data_list_loding_msg: res.data.msg
            });
            if (app.globalData.is_login_check(res.data, _this, 'init')) {
              app.globalData.showToast(res.data.msg);
            }
          }
        },
        fail: function fail() {
          uni.stopPullDownRefresh();
          if (_this.is_first == 0) {
            uni.hideLoading();
          }
          _this.setData({
            data_list_loding_status: 2,
            data_list_loding_msg: _this.$t('common.internet_error_tips')
          });
          app.globalData.showToast(_this.$t('common.internet_error_tips'));
        }
      });
    },
    // 请求参数合并
    request_data_ext_params_merge: function request_data_ext_params_merge(data) {
      // 运费
      var fee = this.plugins_freightfee_choice_data || null;
      if (fee != null) {
        for (var i in fee) {
          data['freightfee_id_' + i] = fee[i];
        }
      }

      // 优惠券
      var coupon_ids = this.plugins_use_coupon_ids;
      if ((coupon_ids || null) != null && coupon_ids.length > 0) {
        for (var i in coupon_ids) {
          data['coupon_id_' + i] = coupon_ids[i];
        }
      }

      // 门店次卡
      var key = 'realstore_card_value';
      var realstore_value = this.plugins_choice_realstore_value;
      if (Object.keys(realstore_value).length > 0) {
        data[key] = realstore_value;
      } else {
        if (data[key] != undefined) {
          delete data[key];
        }
      }

      // 积分
      data['is_points'] = this.plugins_points_status === true ? 1 : 0;
      if (data['is_points'] == 1) {
        data['actual_use_integral'] = this.actual_use_integral;
      }

      // 虚拟币
      data['plugins_coin_payment_id'] = this.plugins_coin_payment_id;
      return data;
    },
    // 用户留言输入事件
    bind_user_note_event: function bind_user_note_event(e) {
      this.setData({
        user_note_value: e.detail.value
      });
    },
    // 用户留言点击
    bind_user_note_tap_event: function bind_user_note_tap_event(e) {
      this.setData({
        user_note_status: true
      });
    },
    // 用户留言失去焦点
    bind_user_note_blur_event: function bind_user_note_blur_event(e) {
      this.setData({
        user_note_status: false
      });
    },
    // 留言快捷选择
    note_fast_event: function note_fast_event(e) {
      var value = e.currentTarget.dataset.value;
      var user_note = this.user_note_value || '';
      if (user_note != '') {
        // 已存在则不追加
        if (user_note.indexOf(value) != -1) {
          return false;
        }
        // 有数据组则增加分割符号
        user_note += ',';
      }
      user_note += value;

      // 大于限定长度则不增加
      if (user_note.length <= 230) {
        this.setData({
          user_note_value: user_note
        });
      }
    },
    // 提交订单
    buy_submit_event: function buy_submit_event(e) {
      var _this2 = this;
      // 表单数据
      var data = this.params;
      data['address_id'] = this.address_id;
      data['payment_id'] = this.payment_id;
      data['payment_type'] = this.payment_type;
      data['user_note'] = this.user_note_value;
      data['site_model'] = this.buy_site_model_value;

      // 数据验证
      var validation = [];
      if (this.buy_site_model_value <= 2) {
        validation.push({
          fields: 'address_id',
          msg: this.$t('buy.buy.3740ur'),
          is_can_zero: 1
        });
        if (!app.globalData.fields_check(data, validation)) {
          return false;
        }
      }

      // 订单商品表单插件数据验证处理
      var buy_ordergoodsform = this.$refs.buy_ordergoodsform || [];
      if (buy_ordergoodsform.length > 0) {
        for (var i in buy_ordergoodsform) {
          if (!buy_ordergoodsform[i].data_check()) {
            return false;
          }
        }
      }

      // 请求参数处理
      data = this.request_data_ext_params_merge(data);

      // 是否需要选择时间
      var datetime = this.buy_datetime_info || {};
      if ((datetime.is_select || false) == true) {
        // 是否必选
        if ((datetime.required || false) == true && (datetime.value || null) == null) {
          app.globalData.showToast(datetime.error_msg || this.$t('buy.buy.q8u066'));
          return false;
        }
        data['appoint_time'] = datetime.value || '';
      }

      // 自提客户名称和电话
      var extraction_contact = this.buy_extraction_contact_info || {};
      if ((extraction_contact.is_write || false) == true) {
        // 是否必选
        if ((extraction_contact.required || false) == true && ((extraction_contact.name || null) == null || (extraction_contact.tel || null) == null)) {
          app.globalData.showToast(extraction_contact.error_msg || this.$t('buy.buy.8fghje'));
          return false;
        }
        data['extraction_contact_name'] = extraction_contact.name || '';
        data['extraction_contact_tel'] = extraction_contact.tel || '';
      }

      // 是否需要选择支付方式、并且未选择虚拟币支付方式
      if (this.total_price > 0 && this.common_order_is_booking != 1 && (this.plugins_coin_payment_id || null) == null) {
        if ((data.payment_id || null) == null) {
          app.globalData.showToast(this.$t('buy.buy.71kidy'));
          return false;
        }
      }

      // 加载loding
      uni.showLoading({
        title: this.$t('buy.buy.r79t77')
      });
      this.setData({
        buy_submit_disabled_status: true
      });
      uni.request({
        url: app.globalData.get_request_url('add', 'buy'),
        method: 'POST',
        data: data,
        dataType: 'json',
        success: function success(res) {
          uni.hideLoading();
          if (res.data.code == 0) {
            _this2.buy_submit_response_handle(res.data);
          } else {
            app.globalData.showToast(res.data.msg);
          }
          _this2.setData({
            buy_submit_disabled_status: false
          });
        },
        fail: function fail() {
          uni.hideLoading();
          _this2.setData({
            buy_submit_disabled_status: false
          });
          app.globalData.showToast(_this2.$t('common.internet_error_tips'));
        }
      });
    },
    // 订单提交响应处理
    buy_submit_response_handle: function buy_submit_response_handle(res) {
      // 是否预约模式，则进入订单列表
      if (res.data.order_status == 0) {
        var self = this;
        uni.showModal({
          title: this.$t('common.warm_tips'),
          content: res.msg,
          confirmText: this.$t('common.confirm'),
          showCancel: false,
          success: function success(res) {
            app.globalData.url_open(self.to_appoint_page, true);
          },
          fail: function fail(res) {
            app.globalData.url_open(self.to_appoint_page, true);
          }
        });
      } else if (res.data.order_status == 2) {
        // 线下支付（开启线下订单正常进入流程）
        app.globalData.url_open(this.to_appoint_page, true);
      } else {
        // 调起支付
        this.$refs.payment.pay_handle(res.data.order_ids.join(','), res.data.payment_id, this.payment_list);
      }
      this.setData({
        is_order_submit_payment: 1
      });
    },
    // 支付方式选择
    payment_event: function payment_event(e) {
      var value = e.currentTarget.dataset.value;
      this.setData({
        payment_id: this.payment_id == value ? 0 : value,
        plugins_coin_payment_id: 0
      });
      this.init();
    },
    // 虚拟币支付方式选择
    plugins_coin_payment_event: function plugins_coin_payment_event(e) {
      var value = e.currentTarget.dataset.value;
      this.setData({
        plugins_coin_payment_id: this.plugins_coin_payment_id == value ? 0 : value,
        payment_id: 0
      });
      this.init();
    },
    // 优惠劵弹层开启
    plugins_coupon_open_event: function plugins_coupon_open_event(e) {
      var index = e.currentTarget.dataset.index;
      var coupon_data = this.plugins_coupon_data[index]['coupon_data'];
      var coupon_choice = coupon_data.coupon_choice || null;
      var temp_list = coupon_data.coupon_list || [];
      // 选中处理
      if (temp_list.length > 0) {
        for (var i in temp_list) {
          temp_list[i]['is_active'] = (coupon_choice || null) !== null && coupon_choice.id == temp_list[i]['id'] ? 1 : 0;
        }
      }
      this.setData({
        plugins_coupon_list: temp_list,
        popup_plugins_coupon_status: true,
        popup_plugins_coupon_index: index
      });
    },
    // 优惠劵弹层关闭
    plugins_coupon_close_event: function plugins_coupon_close_event(e) {
      this.setData({
        popup_plugins_coupon_status: false
      });
    },
    // 优惠劵选择
    plugins_coupon_use_event: function plugins_coupon_use_event(e) {
      var index = e.currentTarget.dataset.index;
      var value = e.currentTarget.dataset.value;
      var temp_ids = this.plugins_use_coupon_ids;
      if (this.popup_plugins_coupon_index !== null && temp_ids.indexOf(value) == -1) {
        var temp_data = this.plugins_coupon_data[this.popup_plugins_coupon_index];
        var temp_list = this.plugins_coupon_list;
        // 当前索引数据已选中则不处理
        if ((temp_list[index]['is_active'] || 0) != 1) {
          // 选中处理
          for (var i in temp_list) {
            temp_list[i]['is_active'] = index == i ? 1 : 0;
          }

          // 根据仓库id和优惠券id记录
          temp_ids[temp_data['warehouse_id']] = value;
          this.setData({
            plugins_use_coupon_ids: temp_ids,
            plugins_coupon_list: temp_list,
            popup_plugins_coupon_status: false
          });

          // 重新获取数据
          this.init();
        }
      }
    },
    // 不使用优惠劵
    plugins_coupon_not_use_event: function plugins_coupon_not_use_event(e) {
      if (this.popup_plugins_coupon_index !== null) {
        var temp_data = this.plugins_coupon_data[this.popup_plugins_coupon_index];
        var temp_list = this.plugins_coupon_list;
        var temp = this.plugins_use_coupon_ids;
        for (var i in temp_list) {
          temp_list[i]['is_active'] = 0;
        }
        temp[temp_data['warehouse_id']] = 0;
        this.setData({
          plugins_coupon_list: temp_list,
          plugins_use_coupon_ids: temp,
          popup_plugins_coupon_status: false
        });
        this.init();
      }
    },
    // 运费选择事件
    plugins_freightfee_change_event: function plugins_freightfee_change_event(e) {
      var temp = this.plugins_freightfee_choice_data;
      temp[e.currentTarget.dataset.wid] = parseInt(e.detail.value);
      this.setData({
        plugins_freightfee_choice_data: temp
      });
      this.init();
    },
    // 地址选择事件
    address_event: function address_event(e) {
      // 带上参数
      var json = this.params || null;
      if (json != null) {
        var params = '&' + Object.keys(json).map(function (key) {
          var temp_val = json[key] === undefined || json[key] === null ? '' : json[key];
          return encodeURIComponent(key) + '=' + encodeURIComponent(temp_val);
        }).join('&');
      } else {
        var params = '';
      }

      // 快递、同城、自提 需要选择地址
      if (this.buy_site_model_value <= 1) {
        app.globalData.url_open('/pages/user-address/user-address?is_back=1' + params);
      } else if (this.buy_site_model_value == 2) {
        app.globalData.url_open('/pages/extraction-address/extraction-address?is_back=1&is_buy=1' + params);
      } else {
        app.globalData.showToast(this.$t('buy.buy.31616e'));
      }
    },
    // 销售,同城,自提,虚拟 模式选择事件
    buy_site_model_event: function buy_site_model_event(e) {
      var index = e.currentTarget.dataset.index || 0;
      if (index != this.buy_site_model_active_index) {
        // 数据设置
        var upd_data = {
          address: null,
          address_id: null,
          buy_site_model_value: e.currentTarget.dataset.value || 0,
          buy_site_model_active_index: index
        };

        // 是否门店模式下
        if (this.is_realstore_model) {
          // 覆盖选择的门店下单类型参数索引值
          upd_data['params'] = _objectSpread(_objectSpread({}, this.params), {
            buy_use_type_data_index: this.buy_site_model_list[index]['index']
          });
        }
        this.setData(upd_data);

        // 删除地址缓存
        uni.removeStorageSync(app.globalData.data.cache_buy_user_address_select_key);

        // 数据初始化
        this.init();
      }
    },
    // 地图查看
    map_event: function map_event(e) {
      var index = e.currentTarget.dataset.index || 0;
      var data = this.goods_list[index] || null;
      if (data == null) {
        app.globalData.showToast(this.$t('user-order-detail.user-order-detail.i876o3'));
        return false;
      }

      // 打开地图
      var name = data.alias || data.name || '';
      var address = (data.province_name || '') + (data.city_name || '') + (data.county_name || '') + (data.address || '');
      app.globalData.open_location(data.lng, data.lat, name, address);
    },
    // 积分使用值输入事件
    points_use_value_event: function points_use_value_event(e) {
      var value = parseInt(e.detail.value || 0);
      var use_integral = parseInt(this.plugins_points_data.use_integral || 0);
      if (value > use_integral && use_integral > 0) {
        value = use_integral;
      }
      this.setData({
        actual_use_integral: value || ''
      });
    },
    // 积分使用值确认事件
    points_use_value_confirm_event: function points_use_value_confirm_event(e) {
      this.setData({
        plugins_points_status: this.actual_use_integral > 0
      });
      this.init();
    },
    // 积分选择事件
    points_event: function points_event(e) {
      this.setData({
        plugins_points_status: !this.plugins_points_status,
        actual_use_integral: this.actual_use_integral > 0 ? this.actual_use_integral : this.plugins_points_data.use_integral
      });
      this.init();
    },
    // 仓库事件
    warehouse_group_event: function warehouse_group_event(e) {
      app.globalData.url_event(e);
    },
    // 下单选择时间
    buy_datetime_event: function buy_datetime_event() {
      var data = uni.getStorageSync(app.globalData.data.cache_time_select_choice_key) || '';
      var temp = this.buy_datetime_info;
      temp['status'] = !temp.status;
      if (data != 'open' && data != 'close') {
        temp['value'] = ((data || null) != null ? data.value : '') || '';
      }
      this.setData({
        buy_datetime_info: temp
      });
    },
    // 自提客户名称和电话输入事件
    extraction_contact_event: function extraction_contact_event(e) {
      var temp = this.buy_extraction_contact_info;
      temp[e.currentTarget.dataset.value] = e.detail.value || '';
      this.setData({
        buy_extraction_contact_info: temp
      });
    },
    // 打开次卡选择
    plugins_realstore_open_event: function plugins_realstore_open_event(e) {
      this.setData({
        popup_plugins_realstore_status: true,
        popup_plugins_realstore_group_id: e.currentTarget.dataset.groupid || 0,
        popup_plugins_realstore_card_index: e.currentTarget.dataset.index || 0
      });
    },
    // 关闭次卡选择
    plugins_realstore_close_event: function plugins_realstore_close_event(e) {
      this.setData({
        popup_plugins_realstore_status: false
      });
    },
    // 次卡选择事件
    plugins_realstore_use_event: function plugins_realstore_use_event(e) {
      var type = e.currentTarget.dataset.type;
      var group_id = this.popup_plugins_realstore_group_id;
      var card_index = this.popup_plugins_realstore_card_index;
      var id = this.plugins_realstore_data['user_card'][group_id]['data'][card_index]['id'];
      var temp = this.plugins_choice_realstore_value;
      if (type == 1) {
        if (temp[group_id] == undefined) {
          temp[group_id] = {};
        }
        temp[group_id][id] = {
          group_id: group_id,
          data_id: id,
          card_id: e.currentTarget.dataset.value
        };
      } else {
        if (temp[group_id] != undefined && temp[group_id][id] != undefined) {
          delete temp[group_id][id];
          if (Object.keys(temp[group_id]).length <= 0) {
            delete temp[group_id];
          }
        }
      }
      this.setData({
        plugins_choice_realstore_value: temp,
        popup_plugins_realstore_status: false
      });
      this.init();
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-alipay/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 119:
/*!**************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/buy/buy.vue?vue&type=style&index=0&lang=css& ***!
  \**************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=style&index=0&lang=css& */ 120);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 120:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/buy/buy.vue?vue&type=style&index=0&lang=css& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[113,"common/runtime","common/vendor"]]]);