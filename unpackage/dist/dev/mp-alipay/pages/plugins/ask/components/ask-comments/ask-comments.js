;my.defineComponent || (my.defineComponent = Component);(my["webpackJsonp"] = my["webpackJsonp"] || []).push([["pages/plugins/ask/components/ask-comments/ask-comments"],{

/***/ 1873:
/*!**********************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/plugins/ask/components/ask-comments/ask-comments.vue ***!
  \**********************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ask-comments.vue?vue&type=template&id=8634b958&scoped=true& */ 1874);
/* harmony import */ var _ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ask-comments.vue?vue&type=script&lang=js& */ 1876);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _ask_comments_vue_vue_type_style_index_0_id_8634b958_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./ask-comments.vue?vue&type=style&index=0&id=8634b958&scoped=true&lang=css& */ 1878);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 52);

var renderjs





/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "8634b958",
  null,
  false,
  _ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/plugins/ask/components/ask-comments/ask-comments.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 1874:
/*!*****************************************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/plugins/ask/components/ask-comments/ask-comments.vue?vue&type=template&id=8634b958&scoped=true& ***!
  \*****************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./ask-comments.vue?vue&type=template&id=8634b958&scoped=true& */ 1875);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_template_id_8634b958_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 1875:
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/plugins/ask/components/ask-comments/ask-comments.vue?vue&type=template&id=8634b958&scoped=true& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    (_vm.data_base.is_ask_comments_show || 0) == 1
      ? _vm.$t("user-order-detail.user-order-detail.423rmr")
      : null
  var m1 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    (_vm.data_base.is_ask_comments_show || 0) == 1
      ? _vm.$t("goods-list.goods-list.8y3cc7")
      : null
  var m2 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    _vm.propType == "detail" &&
    (_vm.data_base.is_ask_comments_show || 0) == 1
      ? _vm.$t("ask-comments.ask-comments.2zlnb5")
      : null
  var m3 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    _vm.propType == "detail" &&
    (_vm.data_base.is_ask_give_thumbs || 0) == 1
      ? _vm.$t("ask-comments.ask-comments.du7rcv")
      : null
  var m4 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    _vm.propType == "detail"
      ? _vm.$t("common.share")
      : null
  var m5 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    (_vm.data_base.is_ask_comments_add || 0) == 1 &&
    !_vm.input_comments_modal_status
      ? _vm.$t("ask-comments.ask-comments.m67961")
      : null
  var m6 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    (_vm.data_base.is_ask_comments_add || 0) == 1 &&
    !_vm.input_comments_modal_status
      ? _vm.$t("user-order.user-order.twc3r7")
      : null
  var l1 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    (_vm.data_base.is_ask_comments_show || 0) == 1 &&
    (_vm.data.comments_list || null) != null &&
    _vm.data.comments_list.length > 0
      ? _vm.__map(_vm.data.comments_list, function (item, index) {
          var $orig = _vm.__get_orig(item)
          var m7 =
            (_vm.data_base.is_ask_comments_show || 0) == 1
              ? _vm.$t("ask-comments.ask-comments.3fcnme")
              : null
          var m8 =
            (_vm.data_base.is_ask_give_thumbs || 0) == 1
              ? _vm.$t("ask-comments.ask-comments.du7rcv")
              : null
          var l0 =
            (item.reply_comments_list || null) != null &&
            item.reply_comments_list.length > 0
              ? _vm.__map(
                  item.reply_comments_list,
                  function (comments, index2) {
                    var $orig = _vm.__get_orig(comments)
                    var m9 =
                      (_vm.data_base.is_ask_comments_show || 0) == 1
                        ? _vm.$t("ask-comments.ask-comments.3fcnme")
                        : null
                    var m10 =
                      (_vm.data_base.is_ask_give_thumbs || 0) == 1
                        ? _vm.$t("ask-comments.ask-comments.du7rcv")
                        : null
                    return {
                      $orig: $orig,
                      m9: m9,
                      m10: m10,
                    }
                  }
                )
              : null
          var m11 =
            (item.comments_count || 0) > 0 &&
            (item.is_comments_list_submit == undefined ||
              item.is_comments_list_submit == 1) &&
            item.is_comments_list_submit == undefined
              ? _vm.$t("goods-list.goods-list.278qr1")
              : null
          var m12 =
            (item.comments_count || 0) > 0 &&
            (item.is_comments_list_submit == undefined ||
              item.is_comments_list_submit == 1) &&
            item.is_comments_list_submit == undefined
              ? _vm.$t("ask-comments.ask-comments.ymmd24")
              : null
          var m13 =
            (item.comments_count || 0) > 0 &&
            (item.is_comments_list_submit == undefined ||
              item.is_comments_list_submit == 1) &&
            !(item.is_comments_list_submit == undefined)
              ? _vm.$t("ask-comments.ask-comments.dfhg54")
              : null
          return {
            $orig: $orig,
            m7: m7,
            m8: m8,
            l0: l0,
            m11: m11,
            m12: m12,
            m13: m13,
          }
        })
      : null
  var m14 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    (_vm.data_base.is_ask_comments_show || 0) == 1 &&
    (_vm.data.comments_list || null) != null &&
    _vm.data.comments_list.length > 0 &&
    (((_vm.data_base.ask_detail_comments_more_page_number || 0) == 0 &&
      (_vm.data.comments_count || 0) > 20) ||
      ((_vm.data_base.ask_detail_comments_more_page_number || 0) > 0 &&
        _vm.data.comments_count >
          _vm.data_base.ask_detail_comments_more_page_number)) &&
    _vm.propType == "detail"
      ? _vm.$t("goods-list.goods-list.278qr1")
      : null
  var m15 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    (_vm.data_base.is_ask_comments_show || 0) == 1 &&
    (_vm.data.comments_list || null) != null &&
    _vm.data.comments_list.length > 0 &&
    (((_vm.data_base.ask_detail_comments_more_page_number || 0) == 0 &&
      (_vm.data.comments_count || 0) > 20) ||
      ((_vm.data_base.ask_detail_comments_more_page_number || 0) > 0 &&
        _vm.data.comments_count >
          _vm.data_base.ask_detail_comments_more_page_number)) &&
    _vm.propType == "detail"
      ? _vm.$t("ask-comments.ask-comments.5401r1")
      : null
  var m16 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    (_vm.data_base.is_ask_comments_show || 0) == 1 &&
    (_vm.data.comments_list || null) != null &&
    _vm.data.comments_list.length > 0 &&
    (((_vm.data_base.ask_detail_comments_more_page_number || 0) == 0 &&
      (_vm.data.comments_count || 0) > 20) ||
      ((_vm.data_base.ask_detail_comments_more_page_number || 0) > 0 &&
        _vm.data.comments_count >
          _vm.data_base.ask_detail_comments_more_page_number)) &&
    _vm.propType == "comments" &&
    (_vm.data.is_comments_list_submit == undefined ||
      _vm.data.is_comments_list_submit == 1)
      ? _vm.$t("ask-comments.ask-comments.4l77wt")
      : null
  var m17 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    _vm.input_comments_modal_status
      ? _vm.$t("ask-comments.ask-comments.8sjar6")
      : null
  var m18 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    _vm.input_comments_modal_status
      ? _vm.$t("ask-comments.ask-comments.m67961")
      : null
  var m19 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    _vm.input_comments_modal_status
      ? _vm.$t("login.login.n24i5u")
      : null
  var m20 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    _vm.input_comments_modal_status
      ? _vm.$t("ask-comments.ask-comments.6l6vz7")
      : null
  var m21 =
    (_vm.data || null) != null &&
    (_vm.data_base || null) != null &&
    _vm.input_comments_modal_status
      ? _vm.$t("user-order.user-order.twc3r7")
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
        m14: m14,
        m15: m15,
        m16: m16,
        m17: m17,
        m18: m18,
        m19: m19,
        m20: m20,
        m21: m21,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 1876:
/*!***********************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/plugins/ask/components/ask-comments/ask-comments.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./ask-comments.vue?vue&type=script&lang=js& */ 1877);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1877:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/plugins/ask/components/ask-comments/ask-comments.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
var common_static_url = app.globalData.get_static_url('common');
var componentPopup = function componentPopup() {
  __webpack_require__.e(/*! require.ensure | components/popup/popup */ "components/popup/popup").then((function () {
    return resolve(__webpack_require__(/*! @/components/popup/popup */ 1598));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentSharePopup = function componentSharePopup() {
  __webpack_require__.e(/*! require.ensure | components/share-popup/share-popup */ "components/share-popup/share-popup").then((function () {
    return resolve(__webpack_require__(/*! @/components/share-popup/share-popup */ 1655));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var componentEmojiPopup = function componentEmojiPopup() {
  __webpack_require__.e(/*! require.ensure | components/emoji-popup/emoji-popup */ "components/emoji-popup/emoji-popup").then((function () {
    return resolve(__webpack_require__(/*! @/components/emoji-popup/emoji-popup */ 2188));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var _default = {
  data: function data() {
    return {
      theme_view: app.globalData.get_theme_value_view(),
      common_static_url: common_static_url,
      avatar: app.globalData.data.default_user_head_src,
      user: null,
      data_base: null,
      data: null,
      emoji_list: [],
      input_comments_value: '',
      input_comments_cursor: 0,
      input_comments_length_value: 500,
      input_comments_length_max: 500,
      input_comments_modal_status: false,
      input_comments_modal_index: 0,
      input_comments_modal_username: '',
      input_comments_modal_ask_comments_id: 0,
      input_comments_modal_reply_comments_id: 0
    };
  },
  props: {
    propType: {
      type: String,
      default: 'detail'
    },
    propData: {
      type: [Object, null],
      default: null
    },
    propDataBase: {
      type: [Object, null],
      default: null
    },
    propEmojiList: {
      type: [Array, null],
      default: []
    },
    propShareInfo: {
      type: [Object, null],
      default: {}
    }
  },
  components: {
    componentPopup: componentPopup,
    componentSharePopup: componentSharePopup,
    componentEmojiPopup: componentEmojiPopup
  },
  // 页面被展示
  created: function created(e) {
    var avatar = app.globalData.data.default_user_head_src;
    var user = app.globalData.get_user_cache_info() || null;
    this.setData({
      user: user,
      avatar: user == null ? avatar : user.avatar || avatar,
      data: this.propData,
      data_base: this.propDataBase,
      emoji_list: this.propEmojiList
    });
  },
  methods: {
    // 分享开启弹层
    popup_share_event: function popup_share_event(e) {
      if ((this.$refs.share || null) != null) {
        this.$refs.share.init({
          share_info: this.propShareInfo
        });
      }
    },
    // 评论弹窗关闭
    modal_close_event: function modal_close_event(e) {
      this.setData({
        input_comments_modal_status: false,
        input_comments_modal_index: 0,
        input_comments_modal_username: '',
        input_comments_modal_ask_comments_id: 0,
        input_comments_modal_reply_comments_id: 0,
        input_comments_value: ''
      });
    },
    // 评论弹窗开启
    modal_open_event: function modal_open_event(e) {
      if (!app.globalData.is_single_page_check()) {
        return false;
      }
      var user = app.globalData.get_user_info(this, 'modal_open_event', e);
      if (user != false) {
        var index = parseInt(e.currentTarget.dataset.index || 0);
        var username = e.currentTarget.dataset.username;
        var ask_comments_id = e.currentTarget.dataset.askcommentsid || 0;
        var reply_comments_id = e.currentTarget.dataset.replycommentsid || 0;
        this.setData({
          input_comments_modal_status: true,
          input_comments_value: '',
          input_comments_modal_index: index,
          input_comments_modal_username: username,
          input_comments_modal_ask_comments_id: ask_comments_id,
          input_comments_modal_reply_comments_id: reply_comments_id
        });
      }
    },
    // 表情选择事件
    emoji_event: function emoji_event() {
      if (this.input_comments_length_value == 0) {
        app.globalData.showToast(this.$t('ask-comments.ask-comments.3o1rq6'));
        return false;
      }
      if ((this.$refs.emoji || null) != null) {
        this.$refs.emoji.init({
          emoji_list: this.emoji_list
        });
      }
    },
    // 评论输入和失去焦点事件
    comments_input_event: function comments_input_event(e) {
      var value = e.detail.value.trim();
      var length = this.input_comments_length_max - value.length;
      this.setData({
        input_comments_cursor: e.detail.cursor || 0,
        input_comments_value: value,
        input_comments_length_value: length <= 0 ? 0 : length
      });
    },
    // 表情选择确认事件
    emoji_choice_confirm_event: function emoji_choice_confirm_event(emoji) {
      var value = this.input_comments_value;
      var cursor = parseInt(this.input_comments_cursor || 0);
      if (value != '') {
        if (cursor == 0) {
          value = emoji + value;
        } else {
          var first = value.substr(0, cursor);
          var last = value.substr(cursor, value.length);
          value = first + emoji + last;
        }
      } else {
        value = emoji;
      }
      var length = this.input_comments_length_max - value.length;
      this.setData({
        input_comments_value: value,
        input_comments_length_value: length <= 0 ? 0 : length
      });
    },
    // 获取评论列表
    comments_list_reply_event: function comments_list_reply_event(e) {
      var _this = this;
      var temp_data = this.data;
      var page = 1;
      var index = parseInt(e.currentTarget.dataset.index || 0);
      var ask_id = e.currentTarget.dataset.askid;
      var ask_comments_id = e.currentTarget.dataset.askcommentsid || 0;
      if (ask_comments_id == 0) {
        if ((temp_data['page'] || null) == null) {
          temp_data['page'] = 1;
        } else {
          temp_data['page'] += 1;
        }
        page = temp_data['page'];
      } else {
        if ((temp_data['comments_list'][index]['page'] || null) == null) {
          temp_data['comments_list'][index]['page'] = 1;
        } else {
          temp_data['comments_list'][index]['page'] += 1;
        }
        page = temp_data['comments_list'][index]['page'];
      }
      uni.showLoading({
        title: this.$t('common.loading_in_text')
      });
      uni.request({
        url: app.globalData.get_request_url('commentsreplylist', 'index', 'ask'),
        method: 'POST',
        data: {
          ask_id: ask_id,
          ask_comments_id: ask_comments_id,
          page: page
        },
        dataType: 'json',
        success: function success(res) {
          uni.hideLoading();
          if (res.data.code == 0) {
            if (ask_comments_id == 0) {
              var temp_list = temp_data['comments_list'] || [];
            } else {
              var temp_list = temp_data['comments_list'][index]['reply_comments_list'] || [];
            }
            var data = res.data.data.data;
            for (var i in data) {
              temp_list.push(data[i]);
            }
            if (ask_comments_id == 0) {
              temp_data['comments_list'] = temp_list;
              temp_data['is_comments_list_submit'] = res.data.data.page >= res.data.data.page_total ? 0 : 1;
            } else {
              temp_data['comments_list'][index]['reply_comments_list'] = temp_list;
              temp_data['comments_list'][index]['is_comments_list_submit'] = res.data.data.page >= res.data.data.page_total ? 0 : 1;
            }
            _this.setData({
              data: temp_data
            });
          } else {
            app.globalData.showToast(res.data.msg);
          }
        },
        fail: function fail() {
          uni.hideLoading();
          app.globalData.showToast(_this.$t('common.internet_error_tips'));
        }
      });
    },
    // 评论
    comments_event: function comments_event(e) {
      var _this2 = this;
      if (!app.globalData.is_single_page_check()) {
        return false;
      }
      var user = app.globalData.get_user_info(this, 'comments_event', e);
      if (user != false) {
        if (this.input_comments_value == '') {
          app.globalData.showToast(this.$t('user-order-comments.user-order-comments.8f303u'));
          return false;
        }
        uni.showLoading({
          title: this.$t('buy.buy.r79t77')
        });
        uni.request({
          url: app.globalData.get_request_url('comments', 'index', 'ask'),
          method: 'POST',
          data: {
            ask_id: this.data.id,
            content: this.input_comments_value,
            ask_comments_id: this.input_comments_modal_ask_comments_id,
            reply_comments_id: this.input_comments_modal_reply_comments_id
          },
          dataType: 'json',
          success: function success(res) {
            uni.hideLoading();
            if (res.data.code == 0) {
              var temp_data = _this2.data;
              if ((_this2.input_comments_modal_ask_comments_id || 0) == 0) {
                var temp_list = temp_data.comments_list || [];
                temp_list.splice(0, 0, res.data.data);
                temp_data['comments_list'] = temp_list;
                temp_data['comments_count'] = parseInt(temp_data['comments_count']) + 1;
              } else {
                var index = _this2.input_comments_modal_index;
                var temp_list = temp_data.comments_list[index]['reply_comments_list'] || [];
                temp_list.splice(0, 0, res.data.data);
                if ((_this2.input_comments_modal_reply_comments_id || 0) != 0) {
                  for (var i in temp_list) {
                    if (temp_list[i]['id'] == _this2.input_comments_modal_reply_comments_id) {
                      temp_list[i]['comments_count'] = parseInt(temp_list[i]['comments_count']) + 1;
                      break;
                    }
                  }
                }
                temp_data.comments_list[index]['reply_comments_list'] = temp_list;
                temp_data.comments_list[index]['comments_count'] = parseInt(temp_data.comments_list[index]['comments_count']) + 1;
              }
              _this2.setData({
                data: temp_data,
                input_comments_value: '',
                input_comments_length_value: _this2.input_comments_length_max,
                input_comments_modal_status: false,
                input_comments_modal_index: 0,
                input_comments_modal_username: '',
                input_comments_modal_ask_comments_id: 0,
                input_comments_modal_reply_comments_id: 0
              });
            } else {
              app.globalData.showToast(res.data.msg);
            }
          },
          fail: function fail() {
            uni.hideLoading();
            app.globalData.showToast(_this2.$t('common.internet_error_tips'));
          }
        });
      }
    },
    // 点赞
    give_thumbs_event: function give_thumbs_event(e) {
      var _this3 = this;
      if (!app.globalData.is_single_page_check()) {
        return false;
      }
      var user = app.globalData.get_user_info(this, 'give_thumbs_event', e);
      if (user != false) {
        var type = parseInt(e.currentTarget.dataset.type || 0);
        var ask_id = e.currentTarget.dataset.askid;
        var ask_comments_id = e.currentTarget.dataset.askcommentsid || 0;
        var reply_comments_id = e.currentTarget.dataset.replycommentsid || 0;
        uni.request({
          url: app.globalData.get_request_url('givethumbs', 'index', 'ask'),
          method: 'POST',
          data: {
            ask_id: ask_id,
            ask_comments_id: ask_comments_id,
            reply_comments_id: reply_comments_id
          },
          dataType: 'json',
          success: function success(res) {
            if (res.data.code == 0) {
              var data = res.data.data;
              var temp_data = _this3.data;
              switch (type) {
                // 博客
                case 0:
                  temp_data.is_give_thumbs = data.is_active;
                  temp_data.give_thumbs_count = data.count;
                  break;
                // 博客评论
                case 1:
                  var index = parseInt(e.currentTarget.dataset.index || 0);
                  temp_data['comments_list'][index]['is_give_thumbs'] = data.is_active;
                  temp_data['comments_list'][index]['give_thumbs_count'] = data.count;
                  break;
                // 博客评论回复
                case 2:
                  var index = parseInt(e.currentTarget.dataset.index || 0);
                  var indexs = parseInt(e.currentTarget.dataset.indexs || 0);
                  temp_data['comments_list'][index]['reply_comments_list'][indexs]['is_give_thumbs'] = data.is_active;
                  temp_data['comments_list'][index]['reply_comments_list'][indexs]['give_thumbs_count'] = data.count;
                  break;
              }
              _this3.setData({
                data: temp_data
              });
            } else {
              if (app.globalData.is_login_check(res.data)) {
                app.globalData.showToast(res.data.msg);
              }
            }
          },
          fail: function fail() {
            app.globalData.showToast(_this3.$t('common.internet_error_tips'));
          }
        });
      }
    },
    // url事件
    url_event: function url_event(e) {
      app.globalData.url_event(e);
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-alipay/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 1878:
/*!*******************************************************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/plugins/ask/components/ask-comments/ask-comments.vue?vue&type=style&index=0&id=8634b958&scoped=true&lang=css& ***!
  \*******************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_style_index_0_id_8634b958_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./ask-comments.vue?vue&type=style&index=0&id=8634b958&scoped=true&lang=css& */ 1879);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_style_index_0_id_8634b958_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_style_index_0_id_8634b958_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_style_index_0_id_8634b958_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_style_index_0_id_8634b958_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_ask_comments_vue_vue_type_style_index_0_id_8634b958_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1879:
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/plugins/ask/components/ask-comments/ask-comments.vue?vue&type=style&index=0&id=8634b958&scoped=true&lang=css& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

}]);
;(my["webpackJsonp"] = my["webpackJsonp"] || []).push([
    'pages/plugins/ask/components/ask-comments/ask-comments-create-component',
    {
        'pages/plugins/ask/components/ask-comments/ask-comments-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('1')['createComponent'](__webpack_require__(1873))
        })
    },
    [['pages/plugins/ask/components/ask-comments/ask-comments-create-component']]
]);
